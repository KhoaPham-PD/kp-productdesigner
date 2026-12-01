export function initializeWaveTransition(scope) {
  const { gsap, ScrollTrigger } = window
    // Defaults — edit these to change fallbacks if no data-attribute is added
    const defaultRows = 6;
    const defaultMode = 'cover';
    const defaultScrollStart = { cover: 'bottom 60%', reveal: 'top bottom' };
    const defaultScrollEnd = { cover: 'bottom top', reveal: 'top center' };
    const defaultScrub = 2.3;
    const defaultShutterDuration = 0.1;
    const defaultStaggerAmount = 0.01;
    // Class names applied to generated elements
    const panelClass = 'shutter-scroll-transition__panel';
    const rowClass = 'shutter-scroll-transition__row';
    // Breakpoints
    const breakpoints = {
      mobile: '(max-width: 478px)',
      landscape: '(max-width: 767px)',
      tablet: '(max-width: 991px)',
    };
    const instances = [];
    let mm = null;
    function getMode(wrapper) {
      return wrapper.dataset.mode === 'reveal' ? 'reveal' : defaultMode;
    }
    function getRows(wrapper) {
      const base = parseInt(wrapper.dataset.rows, 10) || defaultRows;
      if (window.matchMedia(breakpoints.mobile).matches) {
        return parseInt(wrapper.dataset.rowsMobile, 10) || base;
      }
      if (window.matchMedia(breakpoints.landscape).matches) {
        return parseInt(wrapper.dataset.rowsLandscape, 10) || base;
      }
      if (window.matchMedia(breakpoints.tablet).matches) {
        return parseInt(wrapper.dataset.rowsTablet, 10) || base;
      }
      return base;
    }
    function getScrollStart(wrapper, mode) {
      return wrapper.dataset.scrollStart || defaultScrollStart[mode];
    }
    function getScrollEnd(wrapper, mode) {
      return wrapper.dataset.scrollEnd || defaultScrollEnd[mode];
    }
    function createRow() {
      const row = document.createElement('div');
      row.classList.add(rowClass);
      row.setAttribute('data-shutter-scroll-row', '');
      return row;
    }
    function buildRows(wrapper, rows) {
      const panel = document.createElement('div');
      panel.classList.add(panelClass);
      panel.setAttribute('data-shutter-scroll-panel', '');
      panel.style.setProperty('--shutter-panel-height', `${rows * (wrapper.dataset.shutterHeight === '1.5em' ? 1.5 : 3)}em`);
      const fragment = document.createDocumentFragment();
      let count = rows;
      if (wrapper.dataset.shutterDirection === 'wave') count = 0;
      if (wrapper.dataset.shutterDirection === 'pixel') {
        const columns = rows;
        const cellSize = wrapper.getBoundingClientRect().width / columns;
        const targetHeight = rows * 3 * parseFloat(getComputedStyle(wrapper).fontSize);
        count = columns * Math.max(1, Math.round(targetHeight / Math.max(1, cellSize)));
        panel.style.setProperty('--pixel-columns', columns);
      }
      for (let r = 0; r < count; r++) {
        fragment.appendChild(createRow());
      }
      panel.appendChild(fragment);
      wrapper.appendChild(panel);
      return { panel };
    }
    function collectRows(panel) {
      return Array.from(panel.children);
    }
    function createAnimation(wrapper, rows, section, mode) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: getScrollStart(wrapper, mode),
          end: getScrollEnd(wrapper, mode),
          scrub: defaultScrub,
          invalidateOnRefresh: true,
        },
      });
      const fromScale = mode === 'cover' ? 0 : 1;
      const toScale = mode === 'cover' ? 1 : 0;
      if (wrapper.dataset.shutterDirection === 'wave') {
        const panel = wrapper.querySelector('[data-shutter-scroll-panel]');
        const wave = { progress: fromScale };
        const drawWave = () => {
          const progress = wave.progress;
          const amplitude = Math.sin(progress * Math.PI) * 12;
          const points = [];
          for (let step = 0; step <= 60; step++) {
            const x = step / 60;
            const y = (1 - progress) * 100 + Math.sin(x * Math.PI * 2 + progress * Math.PI) * amplitude;
            points.push(`${x * 100}% ${y}%`);
          }
          panel.style.clipPath = `polygon(${points.join(',')}, 100% 100%, 0% 100%)`;
        };
        drawWave();
        tl.to(wave, { progress: toScale, duration: 1, ease: 'none', onUpdate: drawWave });
        return tl;
      }
      if (wrapper.dataset.shutterDirection === 'pixel') {
        gsap.set(rows, { opacity: fromScale });
        tl.to(rows, {
          opacity: toScale,
          duration: 0.015,
          stagger: { amount: 0.3, from: 'random' },
          ease: 'steps(1)',
        });
        return tl;
      }
      const scaleAxis = 'scaleY';
      const origin = mode === 'cover' ? 'bottom center' : 'top center';
      gsap.set(rows, {
        [scaleAxis]: fromScale,
        transformOrigin: origin,
      });
      tl.to(rows, {
        [scaleAxis]: toScale,
        duration: defaultShutterDuration,
        stagger: {
          each: defaultStaggerAmount,
          from: wrapper.dataset.shutterDirection === 'vertical' ? 'random' : 'end',
        },
        ease: 'none',
      });
      return tl;
    }
    function setupInstance(wrapper) {
      const section = wrapper.closest('section') || wrapper.parentElement;
      const rows = getRows(wrapper);
      const mode = getMode(wrapper);
      const { panel } = buildRows(wrapper, rows);
      const rowList = collectRows(panel);
      const tl = createAnimation(wrapper, rowList, section, mode);
      return { wrapper, tl };
    }
    function destroyInstance(instance) {
      if (instance.tl) {
        instance.tl.scrollTrigger?.kill();
        instance.tl.kill();
      }
      const panel = instance.wrapper.querySelector('[data-shutter-scroll-panel]');
      if (panel) panel.remove();
    }
    function buildAll() {
      const wrappers = document.querySelectorAll('[data-shutter-scroll-transition]');
      wrappers.forEach((wrapper) => {
        instances.push(setupInstance(wrapper));
      });
      ScrollTrigger.refresh();
    }
    function destroyAll() {
      instances.forEach(destroyInstance);
      instances.length = 0;
    }
    const wrappers = document.querySelectorAll('[data-shutter-scroll-transition]');
    if (!wrappers.length) return;
    mm = scope.matchMedia();
    mm.add(
      {
        isDesktop: '(min-width: 992px)',
        isTablet: '(min-width: 768px) and (max-width: 991px)',
        isLandscape: '(min-width: 479px) and (max-width: 767px)',
        isMobile: '(max-width: 478px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        if (context.conditions.reduceMotion) return;
        buildAll();
        return () => {
          destroyAll();
        };
      },
    );
  }
