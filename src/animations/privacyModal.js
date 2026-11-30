export function initModalBasic(scope) {
  const modalGroup = document.querySelector('[data-modal-group-status]');
  const modals = document.querySelectorAll('[data-modal-name]');
  const modalTargets = document.querySelectorAll('[data-modal-target]');
  modalTargets.forEach((modalTarget) => {
    scope.on(modalTarget, 'click', function () {
      const modalTargetName = this.getAttribute('data-modal-target');
      modalTargets.forEach((target) => target.setAttribute('data-modal-status', 'not-active'));
      modals.forEach((modal) => modal.setAttribute('data-modal-status', 'not-active'));
      document.querySelector(`[data-modal-target="${modalTargetName}"]`).setAttribute('data-modal-status', 'active');
      document.querySelector(`[data-modal-name="${modalTargetName}"]`).setAttribute('data-modal-status', 'active');
      if (modalGroup) {
        modalGroup.setAttribute('data-modal-group-status', 'active');
      }
      if (window.lenis) window.lenis.stop(); // AGGIUNTO
    });
  });
  document.querySelectorAll('[data-modal-close]').forEach((closeBtn) => {
    scope.on(closeBtn, 'click', closeAllModals);
  });
  scope.on(document, 'keydown', function (event) {
    if (event.key === 'Escape') {
      closeAllModals();
    }
  });
  function closeAllModals() {
    modalTargets.forEach((target) => target.setAttribute('data-modal-status', 'not-active'));
    if (modalGroup) {
      modalGroup.setAttribute('data-modal-group-status', 'not-active');
    }
    if (window.lenis) window.lenis.start(); // AGGIUNTO
  }
}
