const RADIUS = 6371;
const rad = value => value * Math.PI / 180;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function haversine(a, b) {
  const lat = rad(b[1] - a[1]);
  const lon = rad(b[0] - a[0]);
  const h = Math.sin(lat / 2) ** 2 + Math.cos(rad(a[1])) * Math.cos(rad(b[1])) * Math.sin(lon / 2) ** 2;
  return 2 * RADIUS * Math.asin(Math.sqrt(clamp(h, 0, 1)));
}

function bearing(a, b) {
  const delta = rad(b[0] - a[0]);
  return Math.atan2(Math.sin(delta) * Math.cos(rad(b[1])),
    Math.cos(rad(a[1])) * Math.sin(rad(b[1])) - Math.sin(rad(a[1])) * Math.cos(rad(b[1])) * Math.cos(delta));
}

function segmentDistance(point, a, b) {
  const length = haversine(a, b);
  if (length < .000001) return haversine(point, a);
  const delta = haversine(a, point) / RADIUS;
  const angle = bearing(a, point) - bearing(a, b);
  const along = Math.atan2(Math.sin(delta) * Math.cos(angle), Math.cos(delta)) * RADIUS;
  if (along < 0 || along > length) return Math.min(haversine(point, a), haversine(point, b));
  return Math.abs(Math.asin(clamp(Math.sin(delta) * Math.sin(angle), -1, 1))) * RADIUS;
}

function inside(point, ring) {
  let result = false;
  const [x, y] = point;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) result = !result;
  }
  return result;
}

// Rings come from the same simplified, equirectangular SVG used on screen.
export function distanceToCountry(point, rings) {
  if (rings.filter(ring => inside(point, ring)).length % 2 === 1) return 0;
  let nearest = Infinity;
  for (const ring of rings) {
    for (let i = 0; i < ring.length; i++) {
      nearest = Math.min(nearest, segmentDistance(point, ring[i], ring[(i + 1) % ring.length]));
    }
  }
  return nearest < .001 ? 0 : nearest;
}

export function scoreForDistance(distance) {
  return Math.round(5000 * Math.exp(-Math.max(0, distance) / 2000));
}

export function parseMapRings(path) {
  return path.split(/[zZ]/).filter(part => part.trim()).map(part => {
    const values = part.match(/-?\d+(?:\.\d+)?/g).map(Number);
    const ring = [];
    for (let i = 0; i < values.length; i += 2) ring.push([values[i] * .36 - 180, 85 - values[i + 1] * 145 / 430]);
    return ring;
  });
}

export function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export class GameSession {
  constructor(deck) {
    this.deck = [...deck];
    this.index = 0;
    this.total = 0;
    this.results = [];
    this.result = null;
  }
  get current() { return this.deck[this.index]; }
  get complete() { return this.index >= this.deck.length; }
  submit(point, rings) {
    if (this.complete) return null;
    if (this.result) return this.result;
    if (!Array.isArray(point) || point.length !== 2 || !point.every(Number.isFinite)
      || Math.abs(point[0]) > 180 || Math.abs(point[1]) > 90 || !rings.length) return null;
    const distance = distanceToCountry(point, rings);
    if (!Number.isFinite(distance)) return null;
    this.result = Object.freeze({ point: Object.freeze([...point]), distance, score: scoreForDistance(distance) });
    this.total += this.result.score;
    this.results.push(this.result);
    return this.result;
  }
  next() {
    if (!this.result || this.complete) return false;
    this.index++;
    this.result = null;
    return true;
  }
}
