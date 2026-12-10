const bedtime = document.querySelector('#bedtime-range');
const bedtimeOutput = document.querySelector('#bedtime-output');
const cutoffOutput = document.querySelector('#cutoff-output');

function formatHour(value) {
  const hour = ((Number(value) % 24) + 24) % 24;
  const period = hour >= 12 ? 'PM' : 'AM';
  return `${hour % 12 || 12} ${period}`;
}

function updateCutoff() {
  bedtimeOutput.textContent = formatHour(bedtime.value);
  cutoffOutput.textContent = formatHour(Number(bedtime.value) - 6);
}

bedtime.addEventListener('input', updateCutoff);
updateCutoff();

for (const question of document.querySelectorAll('[data-question]')) {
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
