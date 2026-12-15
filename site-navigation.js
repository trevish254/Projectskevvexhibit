const siteSidebar = document.querySelector('#site-sidebar');
const menuToggleButtons = [...document.querySelectorAll('.menu-toggle')];

function setMobileMenuOpen(open) {
  document.body.classList.toggle('mobile-menu-open', open);
  menuToggleButtons.forEach((button) => {
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  });
}

menuToggleButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setMobileMenuOpen(!document.body.classList.contains('mobile-menu-open'));
  });
});

siteSidebar?.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link) return;

  const href = link.getAttribute('href');
  const isDetailRoute = document.body.classList.contains('detail-open');
  setMobileMenuOpen(false);

  if (isDetailRoute && href?.startsWith('#')) {
    event.preventDefault();
    window.location.assign(`${window.location.pathname}${href}`);
  }
});

document.addEventListener('click', (event) => {
  if (!document.body.classList.contains('mobile-menu-open')) return;
  if (siteSidebar?.contains(event.target) || event.target.closest('.menu-toggle')) return;
  setMobileMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !document.body.classList.contains('mobile-menu-open')) return;
  setMobileMenuOpen(false);
  menuToggleButtons.find((button) => button.getClientRects().length)?.focus();
});

window.matchMedia('(min-width: 681px)').addEventListener('change', (event) => {
  if (event.matches) setMobileMenuOpen(false);
});


const fullscreenToggle = document.createElement('button');
fullscreenToggle.className = 'site-fullscreen-toggle';
fullscreenToggle.type = 'button';
fullscreenToggle.setAttribute('aria-label', 'Enter fullscreen');
fullscreenToggle.title = 'Enter fullscreen';
fullscreenToggle.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H3v5M16 3h5v5M21 16v5h-5M8 21H3v-5"/></svg>';
if (document.fullscreenEnabled) {
  document.body.append(fullscreenToggle);

  const updateFullscreenToggle = () => {
    const isFullscreen = Boolean(document.fullscreenElement);
    fullscreenToggle.setAttribute('aria-label', isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen');
    fullscreenToggle.title = isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen';
    fullscreenToggle.classList.toggle('is-fullscreen', isFullscreen);
    fullscreenToggle.innerHTML = isFullscreen
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3v6H3M15 3v6h6M21 15h-6v6M9 21v-6H3"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H3v5M16 3h5v5M21 16v5h-5M8 21H3v-5"/></svg>';
  };

  fullscreenToggle.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      fullscreenToggle.setAttribute('aria-label', 'Fullscreen unavailable');
      fullscreenToggle.title = 'Fullscreen unavailable';
    }
  });
  document.addEventListener('fullscreenchange', updateFullscreenToggle);
}
