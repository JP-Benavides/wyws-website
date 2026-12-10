import { GameSession, parseMapRings } from './game-rules.js';
import { questions } from './questions.js';
import { stories } from './stories.js';

const $ = selector => document.querySelector(selector);
const map = $('#guess-map');
const submit = $('#submit-guess');
const start = $('#start-game');
const overlay = $('#game-overlay');
let phase = 'idle';
const message = $('#map-message');
const categoryLabels = { duration: 'Sleep duration & quality', family: 'Family & culture', schedules: 'Schedules & inequality', substances: 'Substances & sleep' };
const countryRings = new Map();
const svgNS = 'http://www.w3.org/2000/svg';
let session = new GameSession([]);
let svg;
let markers;
let guess = null;
let drag = null;
let frame = { x: 0, y: 0, width: 1000, height: 430 };
let loading = false;

function svgElement(tag, attributes) {
  const element = document.createElementNS(svgNS, tag);
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  return element;
}
const coordinates = ([lon, lat]) => [(lon + 180) / .36, (85 - lat) * 430 / 145];
const location = ([x, y]) => [Math.max(-180, Math.min(180, x * .36 - 180)), Math.max(-60, Math.min(85, 85 - y * 145 / 430))];
const format = value => Math.round(value).toLocaleString('en-US');
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

function storyForQuestion(question) {
  return stories.find(item => item.id === (question.storyId ?? question.id));
}

function findingForQuestion(question, story) {
  return Number.isInteger(question.findingIndex)
    ? story.additionalFindings?.[question.findingIndex]
    : story;
}

function setPhase(value) {
  phase = value;
  $('#game').dataset.phase = value;
  $('#game-clue').hidden = value !== 'active';
  overlay.hidden = value === 'active' || !svg;
  map.inert = value !== 'active' && Boolean(svg);
  $('.game-map-controls').inert = value !== 'active';
  $('#game-welcome').hidden = value !== 'idle';
  $('#result-content').hidden = value !== 'result';
  start.textContent = value === 'result' ? 'Retry' : 'Play';
}

function renderRound() {
  guess = null;
  frame = { x: 0, y: 0, width: 1000, height: 430 };
  svg.querySelectorAll('.answer-country').forEach(path => path.classList.remove('answer-country'));
  renderMap();
  submit.hidden = false;
  submit.disabled = true;
  $('#map-state-label').textContent = 'Place your guess';
  $('#pin-status').textContent = 'No pin placed yet';
  const question = session.current;
  const story = storyForQuestion(question);
  const finding = findingForQuestion(question, story);
  $('#clue-category').textContent = categoryLabels[finding.topic];
  $('#clue-text').textContent = question.fact;
}

function renderMap() {
  if (!svg) return;
  svg.setAttribute('viewBox', `${frame.x} ${frame.y} ${frame.width} ${frame.height}`);
  $('#zoom-in').disabled = frame.width <= 125;
  $('#zoom-out').disabled = frame.width >= 1000;
  markers.replaceChildren();
  if (!guess) return;
  const [x, y] = coordinates(guess);
  const unit = frame.width / Math.max(1, map.clientWidth);
  if (session.result) {
    const story = storyForQuestion(session.current);
    const [ax, ay] = coordinates([story.lon, story.lat]);
    // The line locates the answer; scoring itself uses the nearest border.
    if (Math.abs(x - ax) < 500) markers.append(svgElement('line', { x1: x, y1: y, x2: ax, y2: ay, class: 'answer-line', 'stroke-width': 2 * unit, 'stroke-dasharray': `${5 * unit} ${5 * unit}` }));
    markers.append(svgElement('circle', { cx: ax, cy: ay, r: 7 * unit, class: 'answer-dot', 'stroke-width': 3 * unit }));
  }
  const pin = svgElement('g', { transform: `translate(${x} ${y}) scale(${unit})`, class: 'guess-pin' });
  pin.append(svgElement('path', { d: 'M0 0C-3-5-12-13-12-22a12 12 0 0 1 24 0C12-13 3-5 0 0Z' }));
  pin.append(svgElement('circle', { cx: 0, cy: -22, r: 4, fill: 'white' }));
  markers.append(pin);
}

function placePin(point) {
  if (!svg || phase !== 'active' || session.result || session.complete) return;
  guess = point;
  submit.disabled = false;
  const [lon, lat] = guess;
  $('#pin-status').textContent = `${Math.abs(lat).toFixed(1)}° ${lat >= 0 ? 'N' : 'S'} / ${Math.abs(lon).toFixed(1)}° ${lon >= 0 ? 'E' : 'W'} · Pin placed`;
  renderMap();
}

function pointFromEvent(event) {
  const point = svg.createSVGPoint();
  point.x = event.clientX;
  point.y = event.clientY;
  return point.matrixTransform(svg.getScreenCTM().inverse());
}

function zoom(factor) {
  if (!svg || phase !== 'active') return;
  const width = Math.max(125, Math.min(1000, frame.width * factor));
  const height = width * .43;
  // Keep a selected pin in view while zooming; otherwise zoom around the current center.
  const [cx, cy] = guess ? coordinates(guess) : [frame.x + frame.width / 2, frame.y + frame.height / 2];
  frame = { width, height, x: Math.max(0, Math.min(1000 - width, cx - width / 2)), y: Math.max(0, Math.min(430 - height, cy - height / 2)) };
  renderMap();
}

async function loadMap() {
  if (loading) return;
  loading = true;
  message.hidden = false;
  message.querySelector('p').textContent = 'Loading the world map…';
  message.classList.remove('map-error');
  $('#retry-map').hidden = true;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}world.svg`, { signal: controller.signal });
    if (!response.ok) throw new Error('Map unavailable');
    const parsed = new DOMParser().parseFromString(await response.text(), 'image/svg+xml');
    if (parsed.querySelector('parsererror')) throw new Error('Map invalid');
    const root = parsed.documentElement;
    if (root.localName !== 'svg') throw new Error('Map invalid');
    for (const question of questions) {
      const path = root.querySelector(`[data-country="${question.country}"]`);
      if (!path) throw new Error('Country missing');
      countryRings.set(question.country, parseMapRings(path.getAttribute('d')));
    }
    svg = document.importNode(root, true);
    svg.removeAttribute('width');
    svg.removeAttribute('height');
    svg.setAttribute('aria-hidden', 'true');
    svg.classList.add('game-world');
    svg.querySelectorAll('title, desc').forEach(item => item.remove());
    const grid = svgElement('g', { class: 'world-grid' });
    for (let x = 0; x <= 1000; x += 1000 / 12) grid.append(svgElement('line', { x1: x, x2: x, y1: 0, y2: 430 }));
    for (let y = 15; y < 430; y += 430 * 30 / 145) grid.append(svgElement('line', { x1: 0, x2: 1000, y1: y, y2: y }));
    svg.prepend(grid);
    markers = svgElement('g', { class: 'game-markers' });
    svg.append(markers);
    map.append(svg);
    message.hidden = true;
    setPhase(phase);
    renderMap();
  } catch {
    message.classList.add('map-error');
    message.querySelector('p').textContent = 'The map couldn’t load. Try again to start your guess.';
    $('#retry-map').hidden = false;
    submit.disabled = true;
  } finally {
    clearTimeout(timeout);
    loading = false;
  }
}

map.addEventListener('pointerdown', event => {
  if (!svg || phase !== 'active' || event.button !== 0 || event.target.closest('button')) return;
  const point = pointFromEvent(event);
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY, point, frame: { ...frame }, moved: false };
  map.setPointerCapture(event.pointerId);
});
map.addEventListener('pointermove', event => {
  if (!drag || event.pointerId !== drag.id) return;
  if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 6) drag.moved = true;
  if (!drag.moved) return;
  const scale = Math.min(map.clientWidth / drag.frame.width, map.clientHeight / drag.frame.height);
  frame.x = Math.max(0, Math.min(1000 - frame.width, drag.frame.x - (event.clientX - drag.x) / scale));
  frame.y = Math.max(0, Math.min(430 - frame.height, drag.frame.y - (event.clientY - drag.y) / scale));
  renderMap();
});
map.addEventListener('pointerup', event => {
  if (!drag || drag.id !== event.pointerId) return;
  if (!drag.moved) {
    const point = pointFromEvent(event);
    if (point.x >= 0 && point.x <= 1000 && point.y >= 0 && point.y <= 430) placePin(location([point.x, point.y]));
  }
  drag = null;
  map.releasePointerCapture(event.pointerId);
});
map.addEventListener('pointercancel', () => { drag = null; });
map.addEventListener('lostpointercapture', () => { drag = null; });
map.addEventListener('keydown', event => {
  if (event.target !== map) return;
  if (event.key === '+' || event.key === '=') { event.preventDefault(); zoom(.5); return; }
  if (event.key === '-') { event.preventDefault(); zoom(2); return; }
  if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  if (!svg || phase !== 'active' || session.result || session.complete) return;
  const point = guess ? [...guess] : location([frame.x + frame.width / 2, frame.y + frame.height / 2]);
  const step = (event.shiftKey ? .25 : 2) * frame.width / 1000;
  if (event.key === 'ArrowLeft') point[0] -= step;
  if (event.key === 'ArrowRight') point[0] += step;
  if (event.key === 'ArrowUp') point[1] += step;
  if (event.key === 'ArrowDown') point[1] -= step;
  point[0] = Math.max(-180, Math.min(180, point[0]));
  point[1] = Math.max(-60, Math.min(85, point[1]));
  const [x, y] = coordinates(point);
  if (x < frame.x || x > frame.x + frame.width || y < frame.y || y > frame.y + frame.height) {
    frame.x = Math.max(0, Math.min(1000 - frame.width, x - frame.width / 2));
    frame.y = Math.max(0, Math.min(430 - frame.height, y - frame.height / 2));
  }
  placePin(point);
});
$('#zoom-in').addEventListener('click', () => zoom(.5));
$('#zoom-out').addEventListener('click', () => zoom(2));
$('#zoom-reset').addEventListener('click', () => {
  frame = { x: 0, y: 0, width: 1000, height: 430 };
  renderMap();
});
$('#retry-map').addEventListener('click', loadMap);

submit.addEventListener('click', () => {
  if (!guess || !svg || session.result || session.complete) return;
  const result = session.submit(guess, countryRings.get(session.current.country) || []);
  if (!result) return;
  const story = storyForQuestion(session.current);
  const finding = findingForQuestion(session.current, story);
  const population = finding.population
    ? `<p class="overlay-population"><strong>Study population:</strong> ${escapeHTML(finding.population)}</p>`
    : '';
  $('#result-content').innerHTML = `
    <p class="eyebrow">${result.distance === 0 ? 'A PERFECT GUESS' : 'THE ANSWER'}</p>
    <h2 class="answer-name">${escapeHTML(story.location)}</h2>
    <div class="result-points">${format(result.score)}<span> / 5,000 pts</span></div>
    <p class="distance-result">${result.distance === 0 ? 'Inside the country. Right on target.' : `${result.distance < 1 ? 'Less than 1' : format(result.distance)} km from the nearest border.`}</p>
    <div class="overlay-learning">
      <p class="overlay-story">${escapeHTML(finding.context)}</p>
      <p class="overlay-interpretation"><strong>Why it matters:</strong> ${escapeHTML(finding.interpretation)}</p>
      ${population}
    </div>`;
  $('#map-state-label').textContent = 'Guess locked';
  setPhase('result');
  svg.querySelector(`[data-country="${session.current.country}"]`).classList.add('answer-country');
  frame = { x: 0, y: 0, width: 1000, height: 430 };
  renderMap();
  start.focus({ preventScroll: true });
});
start.addEventListener('click', () => {
  if (!svg || phase === 'active') return;
  const available = questions.filter(question => question.id !== session.current?.id);
  session = new GameSession([available[Math.floor(Math.random() * available.length)]]);
  setPhase('active');
  renderRound();
  $('#clue-text').setAttribute('tabindex', '-1');
  $('#clue-text').focus({ preventScroll: true });
});
new ResizeObserver(renderMap).observe(map);
setPhase('idle');
loadMap();
