export function initializeNavigationVisibility(scope) {
  const header = document.querySelector('.underlay-nav__header');
  if (!header) return;

  let anchorY = Math.max(0, window.scrollY);
  let lastScrollTime = -Infinity;
  const show = () => header.classList.remove('is-idle');

  function onScroll() {
    const y = Math.max(0, window.scrollY);
    const delta = y - anchorY;
    lastScrollTime = performance.now();
    if (y <= 8) {
      show();
      anchorY = y;
    } else if (Math.abs(delta) >= 5) {
      header.classList.toggle('is-idle', delta > 0);
      anchorY = y;
    }
  }

  scope.on(window, 'scroll', onScroll, { passive: true });
  if (window.lenis) {
    const lenis = window.lenis
    lenis.on('scroll', onScroll)
    scope.add(() => lenis.off('scroll', onScroll))
  }
  scope.on(header, 'focusin', show);
  scope.on(header, 'pointerdown', show);
  scope.on(window, 'pointermove', event => {
    if (performance.now() - lastScrollTime < 200) return;
    if (event.clientY <= header.offsetHeight) show();
  }, { passive: true });
  show();
}
