import './atlas.js';
import './game.js';

const modeButtons = [...document.querySelectorAll('[data-mode]')];

function setMode(mode, updateURL = false) {
  const play = mode === 'play';
  document.body.dataset.mode = mode;
  document.querySelector('#game').hidden = !play;
  document.querySelector('#explore').hidden = play;
  const skip = document.querySelector('.skip-link');
  skip.href = play ? '#game' : '#explore';
  skip.textContent = play ? 'Skip to the game' : 'Skip to the atlas';
  for (const item of modeButtons) item.setAttribute('aria-pressed', String(item.dataset.mode === mode));

  if (updateURL) {
    const url = new URL(window.location.href);
    if (play) url.searchParams.set('mode', 'play');
    else url.searchParams.delete('mode');
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
  }
}

for (const button of modeButtons) {
  button.addEventListener('click', () => setMode(button.dataset.mode, true));
}

const requestedMode = new URLSearchParams(window.location.search).get('mode');
setMode(requestedMode === 'play' ? 'play' : 'explore');

const rules = document.querySelector('#rules-dialog');
document.querySelector('#how-to-play').addEventListener('click', () => rules.showModal());
for (const id of ['close-rules', 'start-playing']) document.getElementById(id).addEventListener('click', () => rules.close());
