// Preserve the route-specific logo styling without a platform runtime.
export function initializeCurrentRoute() {
  const path = location.pathname.replace(/\/+$/, '') || '/';
  document.querySelectorAll('.nav-logo[href]').forEach(link => {
    const destination = new URL(link.href).pathname.replace(/\/+$/, '') || '/';
    link.classList.toggle('is-current', destination === path);
  });
}
