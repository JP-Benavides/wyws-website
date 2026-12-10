const questions = [...document.querySelectorAll('[data-question]')];

for (const question of questions) {
  const buttons = [...question.querySelectorAll('[data-correct]')];
  const feedback = question.querySelector('[data-feedback]');

  for (const button of buttons) {
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      for (const choice of buttons) {
        choice.setAttribute('aria-pressed', String(choice === button));
        choice.classList.toggle('is-correct', choice === button && button.dataset.correct === 'true');
        choice.classList.toggle('is-incorrect', choice === button && button.dataset.correct === 'false');
      }
      feedback.textContent = button.dataset.feedback;
      feedback.dataset.result = button.dataset.correct === 'true' ? 'correct' : 'incorrect';
    });
  }
}
