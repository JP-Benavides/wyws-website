import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');

test('substances page presents caffeine, alcohol and energy-drink evidence', async () => {
  const html = await read('substances.html');
  assert.match(html, /<h1[^>]*>What you consume changes the night\.<\/h1>/);
  assert.match(html, />6 hours</);
  assert.match(html, />57%</);
  assert.match(html, /first REM period is delayed/i);
  for (const doi of ['10.5664/jcsm.3170', '10.1111/acer.12006', '10.29219/fnr.v70.12190']) {
    assert.ok(html.includes(doi), doi);
  }
});

test('caffeine cutoff tool and myth quiz are accessible', async () => {
  const [html, script] = await Promise.all([read('substances.html'), read('src/substances.js')]);
  assert.match(html, /id="bedtime-range"[^>]*type="range"/);
  assert.match(html, /id="cutoff-output"/);
  assert.equal((html.match(/data-question/g) ?? []).length, 3);
  assert.equal((html.match(/aria-live="polite"/g) ?? []).length, 3);
  assert.match(script, /Number\(bedtime\.value\) - 6/);
  assert.match(script, /aria-pressed/);
});

test('all pages expose the four-part navigation', async () => {
  const pages = await Promise.all(['index.html', 'drowsy-driving.html', 'substances.html'].map(read));
  for (const html of pages) {
    assert.match(html, />Explore<\/a>|>Explore<\/button>/);
    assert.match(html, />Play<\/a>|>Play<\/button>/);
    assert.match(html, />Safety<\/a>/);
    assert.match(html, />Substances<\/a>/);
  }
  assert.match(pages[2], /aria-current="page">Substances<\/a>/);
});
