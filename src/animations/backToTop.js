export function initializeBackToTop(scope) {
  const button = document.querySelector('.back-to-top');
  if (!button) return;

  const threshold = 600;
  const idleDelay = 3000;
  let anchorY = Math.max(0, window.scrollY);
  let timer;
  let returning = false;
  let themeFrame = 0;
  const sections = [...document.querySelectorAll('[data-theme-section]')].reverse();
  function updateTheme() {
    themeFrame = 0;
    const buttonRect = button.getBoundingClientRect();
    const sampleY = buttonRect.top + buttonRect.height / 2;
    const section = sections.find(element => {
      const rect = element.getBoundingClientRect();
      return rect.top <= sampleY && rect.bottom >= sampleY;
    });
    // Reset to the page's light palette outside marked sections.
    let light = !section || section.dataset.themeSection === 'light';
    if (section?.hasAttribute('data-contour-background')) {
      const rect = section.getBoundingClientRect();
      // This section fades from dark at 18% to cream at 91%.
      const progress = (sampleY - rect.top) / rect.height;
      light = progress > .55;
    }
    button.classList.toggle('on-light-background', light);
  }
  const scheduleTheme = () => {
    if (!themeFrame) themeFrame = scope.requestFrame(updateTheme);
  };

  const hide = () => {
    scope.clearDelay(timer);
    button.classList.remove('is-visible');
    button.setAttribute('aria-hidden', 'true');
    button.tabIndex = -1;
    button.inert = true;
  };
  const scheduleHide = () => {
    scope.clearDelay(timer);
    timer = scope.delay(() => {
      if (!button.matches(':hover, :focus-within')) hide();
    }, idleDelay);
  };
  const show = () => {
    if (!button.classList.contains('is-visible')) {
      updateTheme();
      button.classList.add('is-visible');
      button.setAttribute('aria-hidden', 'false');
      button.tabIndex = 0;
      button.inert = false;
      scheduleHide();
    }
  };

  scope.on(window, 'scroll', () => {
    scheduleTheme();
    const y = Math.max(0, window.scrollY);
    const delta = y - anchorY;
    if (y <= threshold) {
      hide();
      returning = false;
    } else if (!returning) {
      if (anchorY <= threshold || delta <= -5) show();
    }
    if (Math.abs(delta) >= 5 || y <= threshold) anchorY = y;
  }, { passive: true });
  scope.on(window, 'resize', scheduleTheme, { passive: true });
  updateTheme();

  scope.on(button, 'pointerenter', () => scope.clearDelay(timer));
  scope.on(button, 'pointermove', scheduleHide, { passive: true });
  scope.on(button, 'pointerleave', scheduleHide);
  scope.on(button, 'focus', () => scope.clearDelay(timer));
  scope.on(button, 'blur', scheduleHide);
  scope.on(button, 'click', () => {
    returning = true;
    button.blur();
    hide();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (window.lenis) window.lenis.scrollTo(0, { immediate: reduced });
    else window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
  });
}
