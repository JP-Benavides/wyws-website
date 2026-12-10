import test from 'node:test';
import assert from 'node:assert/strict';
import { distanceToCountry, scoreForDistance, GameSession, haversine } from '../src/game-rules.js';
import { questions } from '../src/questions.js';
import { stories } from '../src/stories.js';

const square = [[[0, 0], [10, 0], [10, 10], [0, 10], [0, 0]]];
test('inside country and on border earn zero distance and full points', () => {
  assert.equal(distanceToCountry([5, 5], square), 0);
  assert.ok(distanceToCountry([0, 5], square) < .001);
  assert.equal(scoreForDistance(0), 5000);
});
test('outside distance uses nearest border, not country center', () => {
  assert.ok(Math.abs(distanceToCountry([-1, 5], square) - 110.77) < 1);
});
test('distance handles islands and the short route across the date line', () => {
  const islands = [...square, [[170, 0], [180, 0], [180, 10], [170, 10], [170, 0]]];
  assert.equal(distanceToCountry([175, 5], islands), 0);
  assert.ok(distanceToCountry([-179, 5], islands) < 112);
  assert.ok(Math.abs(haversine([179, 0], [-179, 0]) - 222.39) < 1);
});
test('points fall with distance and remain in range', () => {
  assert.ok(scoreForDistance(100) > scoreForDistance(1000));
  assert.equal(scoreForDistance(2000), 1839);
  assert.ok(scoreForDistance(20000) >= 0);
});
test('one locked guess per question, no skipping or duplicate points', () => {
  const game = new GameSession(['a', 'b']);
  assert.equal(game.next(), false);
  assert.equal(game.submit(null, square), null);
  const result = game.submit([5, 5], square);
  assert.equal(result.score, 5000);
  assert.equal(game.submit([30, 30], square), result);
  assert.equal(game.total, 5000);
  assert.equal(game.next(), true);
  assert.equal(game.current, 'b');
  game.submit([5, 5], square);
  game.next();
  assert.equal(game.complete, true);
  assert.equal(game.total, 10000);
  assert.equal(game.submit([5, 5], square), null);
});
test('empty deck is complete; invalid coordinates and geometry cannot score', () => {
  assert.equal(new GameSession([]).complete, true);
  const game = new GameSession(['a']);
  assert.equal(game.submit([NaN, 0], square), null);
  assert.equal(game.submit([181, 0], square), null);
  assert.equal(game.submit([5, 5], []), null);
});
test('questions are unique country-specific facts with existing stories', () => {
  assert.equal(questions.length, 20);
  assert.equal(stories.length, 25);
  assert.equal(new Set(questions.map(q => q.id)).size, questions.length);
  for (const q of questions) {
    const story = stories.find(s => s.id === q.id);
    assert.ok(story);
    assert.ok(q.fact.length > 40);
    assert.ok(!q.fact.toLowerCase().includes(story.location.toLowerCase()));
    assert.match(q.country, /^[A-Z]{3}$/);
  }
  assert.ok(!questions.some(q => ['global', 'china', 'philippines', 'thailand', 'germany', 'italy'].includes(q.id)));
});

test('every answer has usable map geometry and an inland point earns full marks', async () => {
  const { readFile } = await import('node:fs/promises');
  const { parseMapRings } = await import('../src/game-rules.js');
  const map = await readFile(new URL('../public/world.svg', import.meta.url), 'utf8');
  const points = { JPN: [138, 36], AUS: [134, -25], BGD: [90, 24], BRA: [-48, -16], CAN: [-106, 56], GHA: [-1, 8], MEX: [-102, 23], NZL: [175, -39], NOR: [9, 61], ZAF: [25, -29], GBR: [-1, 52], USA: [-98, 39], FIN: [26, 64], SVK: [19, 49], IND: [79, 22], ARE: [54, 24], IRL: [-8, 53], KOR: [128, 36], SWE: [17, 62], POL: [19, 52] };
  for (const q of questions) {
    const path = map.match(new RegExp(`data-country="${q.country}" d="([^"]+)"`));
    assert.ok(path, q.country);
    const rings = parseMapRings(path[1]);
    assert.ok(rings.every(ring => ring.length >= 3));
    assert.equal(distanceToCountry(points[q.country], rings), 0, q.country);
  }
});


test('new research stories preserve the study scope and question-to-story links', () => {
  const ids = ['finland', 'slovakia', 'india', 'united-arab-emirates', 'ireland', 'south-korea'];
  for (const id of ids) {
    const story = stories.find(item => item.id === id);
    assert.ok(story, id);
    assert.match(story.population, /2021/);
    assert.match(story.population, /Oura/);
    assert.match(story.population, /not national averages/);
    const question = questions.find(item => item.id === id);
    assert.ok(question, id);
    assert.match(question.fact, /2021/);
  }
  assert.equal(stories.find(item => item.id === 'slovakia').metric, '87.37%');
});
