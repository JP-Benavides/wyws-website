import './atlas.js';
import './game.js';

const modeButtons = [...document.querySelectorAll('[data-mode]')];
for (const button of modeButtons) {
  button.addEventListener('click', () => {
    const play = button.dataset.mode === 'play';
    document.body.dataset.mode = button.dataset.mode;
    document.querySelector('#game').hidden = !play;
    document.querySelector('#explore').hidden = play;
    const skip = document.querySelector('.skip-link');
    skip.href = play ? '#game' : '#explore';
    skip.textContent = play ? 'Skip to the game' : 'Skip to the atlas';
    for (const item of modeButtons) item.setAttribute('aria-pressed', String(item === button));
  });
}
const rules = document.querySelector('#rules-dialog');
document.querySelector('#how-to-play').addEventListener('click', () => rules.showModal());
for (const id of ['close-rules', 'start-playing']) document.getElementById(id).addEventListener('click', () => rules.close());
