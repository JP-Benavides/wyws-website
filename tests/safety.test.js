import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');

test('drowsy-driving page presents the key safety evidence and sources', async () => {
  const html = await read('drowsy-driving.html');
  assert.match(html, /<h1[^>]*>Sleepiness changes how you drive\.<\/h1>/);
  assert.match(html, />644</);
  assert.match(html, />91,000</);
  assert.match(html, />50,000</);
  assert.match(html, /more than 100 yards/i);
  assert.match(html, /Midnight–6 AM/);
  assert.match(html, /https:\/\/www\.nhtsa\.gov\/risky-driving\/drowsy-driving/);
  assert.match(html, /https:\/\/www\.fmcsa\.dot\.gov\/regulations\/hours-service\/summary-hours-service-regulations/);
});

test('safety quiz has three labeled questions with live feedback', async () => {
  const html = await read('drowsy-driving.html');
  assert.equal((html.match(/data-question/g) ?? []).length, 3);
  assert.equal((html.match(/class="quiz-feedback"/g) ?? []).length, 3);
  assert.equal((html.match(/aria-live="polite"/g) ?? []).length, 3);
  assert.ok((html.match(/data-correct="true"/g) ?? []).length >= 3);
});

test('navigation connects Explore, Play and Safety', async () => {
  const [atlas, safety, main] = await Promise.all([
    read('index.html'),
    read('drowsy-driving.html'),
    read('src/main.js'),
  ]);
  assert.match(atlas, /href="\.\/drowsy-driving\.html">Safety<\/a>/);
  assert.match(safety, /href="\.\/\?mode=play">Play<\/a>/);
  assert.match(safety, /aria-current="page">Safety<\/a>/);
  assert.match(main, /get\('mode'\)/);
});
