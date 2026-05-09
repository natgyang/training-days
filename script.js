const getRandEvent = () => {
  const random = Math.floor(Math.random() * 3);
  if (random === 0) return 'Marathon';
  else if (random === 1) return 'Triathlon';
  else if (random === 2) return 'Pentathlon';
};

const getTrainingDays = event => {
  let days;
  if (event === 'Marathon') days = 50;
  else if (event === 'Triathlon') days = 100;
  else if (event === 'Pentathlon') days = 200;
  return days;
};

const eventEmojis = { Marathon: '🏅', Triathlon: '🚴', Pentathlon: '🥇' };

function generateSchedule() {
  const inputs = document.querySelectorAll('#athletes-container input');
  const resultsDiv = document.getElementById('results');
  resultsDiv.innerHTML = '';

  inputs.forEach((input) => {
    const name = input.value.trim();
    if (!name) return;
    const event = getRandEvent();
    const days = getTrainingDays(event);
    const card = document.createElement('div');
    card.className = 'result-card';
    card.innerHTML = `
      <div class="result-name">${name}</div>
      <div class="result-event">${eventEmojis[event]} ${event}</div>
      <div class="result-days">Training time: <span>${days} days</span></div>
    `;
    resultsDiv.appendChild(card);
  });

  resultsDiv.style.display = 'flex';
}