export function initializeSectionThemes(scope) {
    let ticking = false;
    let currentTheme = null;
    let currentBg = null;
    const navBarHeight = document.querySelector('[data-nav-bar-height]');
    const themeObserverOffset = navBarHeight ? navBarHeight.offsetHeight / 2 : 0;
    const themeSections = document.querySelectorAll('[data-theme-section]');
    const themeNavElements = document.querySelectorAll('[data-theme-nav]');
    const bgNavElements = document.querySelectorAll('[data-bg-nav]');
    function updateElements(elements, attribute, value) {
      elements.forEach((el) => {
        el.setAttribute(attribute, value);
      });
    }
    function checkThemeSection() {
      for (const themeSection of themeSections) {
        const rect = themeSection.getBoundingClientRect();
        const themeSectionTop = rect.top;
        const themeSectionBottom = rect.bottom;
        if (themeSectionTop <= themeObserverOffset && themeSectionBottom >= themeObserverOffset) {
          const themeSectionActive = themeSection.getAttribute('data-theme-section');
          const bgSectionActive = themeSection.getAttribute('data-bg-section');
          if (themeSectionActive !== currentTheme) {
            updateElements(themeNavElements, 'data-theme-nav', themeSectionActive);
            currentTheme = themeSectionActive;
          }
          if (bgSectionActive && bgSectionActive !== currentBg) {
            updateElements(bgNavElements, 'data-bg-nav', bgSectionActive);
            currentBg = bgSectionActive;
          }
          break;
        }
      }
      ticking = false;
    }
    scope.on(window, 
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          scope.requestFrame(checkThemeSection);
        }
      },
      { passive: true },
    );
    scope.on(window, 'resize', () => {
      if (!ticking) {
        ticking = true;
        scope.requestFrame(checkThemeSection);
      }
    });
    checkThemeSection();
  }
