import { useLayoutEffect } from 'react'
import { createEffectScope } from '../animations/createEffectScope.js'
import { initializeSmoothScroll } from '../animations/smoothScroll.js'
import { initGlobalParallax } from '../animations/globalParallax.js'
import { initModalBasic } from '../animations/privacyModal.js'
import { initStickyTitleScroll } from '../animations/contourText.js'
import { initFooterParallax } from '../animations/footerParallax.js'
import { initializeHeroBackground } from '../animations/heroBackground.js'
import { initializeWaveTransition } from '../animations/waveTransition.js'
import { initializeNavigationHover } from '../animations/navigationHover.js'
import { initializeSectionThemes } from '../animations/sectionThemes.js'
import { initializeHeroLoader } from '../animations/heroLoader.js'
import { initializeCurrentRoute } from '../animations/currentRoute.js'
import { initializeChromaGrid } from '../animations/chromaGrid.js'
import { initializeNavigationVisibility } from '../animations/navigationVisibility.js'
import { initializeBackToTop } from '../animations/backToTop.js'
import { initializeContourBackground } from '../animations/contourBackground.js'
import { initializeInitialHash } from '../animations/initialHash.js'

export function usePortfolioEffects() {
  useLayoutEffect(() => {
    const { gsap, SplitText, ScrollTrigger, CustomEase } = window
    gsap.registerPlugin(SplitText, ScrollTrigger, CustomEase)
    const scope = createEffectScope(document.getElementById('root'))
    scope.run(() => {
      initializeSmoothScroll(scope)
      initializeCurrentRoute()
      initializeChromaGrid(scope)
      initializeNavigationVisibility(scope)
      initializeBackToTop(scope)
      initializeContourBackground(scope)
      initGlobalParallax(scope)
      initModalBasic(scope)
      initStickyTitleScroll(scope)
      initFooterParallax(scope)
      initializeHeroBackground(scope)
      initializeWaveTransition(scope)
      initializeNavigationHover(scope)
      initializeSectionThemes(scope)
      initializeInitialHash(scope)
      initializeHeroLoader(scope)
    })
    // Fonts may finish after hydration. Refresh layout without changing animations.
    document.fonts.ready.then(() => {
      if (!scope.disposed) ScrollTrigger.refresh()
    })
    return () => scope.dispose()
  }, [])
}
