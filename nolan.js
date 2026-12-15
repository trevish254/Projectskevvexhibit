const clock = document.querySelector('#nb-clock');

function updateNewYorkClock() {
  if (!clock) return;
  const time = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).format(new Date());
  clock.textContent = time;
}

updateNewYorkClock();
window.setInterval(updateNewYorkClock, 1000);

document.querySelectorAll('.nb-project').forEach((project) => {
  const toggle = project.querySelector('.nb-project-toggle');
  const gallery = project.querySelector('.nb-gallery');
  toggle?.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    gallery?.classList.toggle('is-collapsed', expanded);
    const plus = toggle.querySelector('.nb-plus');
    if (plus) plus.textContent = expanded ? '+' : '−';
  });

  project.querySelectorAll('.nb-view-controls button[data-columns]').forEach((button) => {
    button.addEventListener('click', () => {
      project.querySelectorAll('.nb-view-controls button').forEach((item) => item.classList.remove('is-active'));
      button.classList.add('is-active');
      gallery?.setAttribute('data-columns', button.dataset.columns);
    });
  });
});
