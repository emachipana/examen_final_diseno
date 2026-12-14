// utilidades
document.addEventListener('DOMContentLoaded', () => {
  initBackToTop();
  initAccessibleCarousel();
});

function initBackToTop() {
  const backToTopBtn = document.getElementById('btnBackToTop');
  if (!backToTopBtn) return;

  const toggleVisibility = () => {
    if (window.scrollY > 320) {
      backToTopBtn.classList.add('is-visible');
    } else {
      backToTopBtn.classList.remove('is-visible');
    }
  };

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  toggleVisibility();

  backToTopBtn.addEventListener('click', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  });
}

function initAccessibleCarousel() {
  const carouselEl = document.getElementById('carouselCampus');
  const toggleBtn = document.getElementById('carouselToggleBtn');
  const statusEl = document.getElementById('carouselStatus');

  if (!carouselEl || !toggleBtn || typeof bootstrap === 'undefined') return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const carouselInstance = bootstrap.Carousel.getOrCreateInstance(carouselEl, {
    interval: prefersReducedMotion ? false : 5500,
    ride: prefersReducedMotion ? false : 'carousel',
    pause: 'hover'
  });

  let isPaused = prefersReducedMotion;

  const updateButtonUI = () => {
    const icon = toggleBtn.querySelector('i');
    const label = toggleBtn.querySelector('span');
    toggleBtn.setAttribute('aria-pressed', String(isPaused));

    if (isPaused) {
      if (icon) icon.className = 'bi bi-play-fill';
      if (label) label.textContent = 'Reanudar presentación';
      if (statusEl) statusEl.textContent = 'Presentación pausada.';
    } else {
      if (icon) icon.className = 'bi bi-pause-fill';
      if (label) label.textContent = 'Pausar presentación';
      if (statusEl) statusEl.textContent = 'Presentación en reproducción automática.';
    }
  };

  updateButtonUI();

  toggleBtn.addEventListener('click', () => {
    isPaused = !isPaused;
    if (isPaused) {
      carouselInstance.pause();
    } else {
      carouselInstance.cycle();
    }
    updateButtonUI();
  });
}
