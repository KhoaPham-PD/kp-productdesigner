import { useLayoutEffect } from 'react'
import { createEffectScope } from '../animations/createEffectScope.js'
import { initializeSmoothScroll } from '../animations/smoothScroll.js'
import { initializeNavigationHover } from '../animations/navigationHover.js'
import { initializeNavigationVisibility } from '../animations/navigationVisibility.js'
import { initializeBackToTop } from '../animations/backToTop.js'
import { initializeProjectText } from '../animations/projectText.js'
import { initializeProjectUsers } from '../animations/projectUsers.js'
import { initializeProjectHero } from '../animations/projectHero.js'
import { initializeProjectImages } from '../animations/projectImages.js'

export function useProjectEffects(root) {
  useLayoutEffect(() => {
    const scope = createEffectScope(root.current)
    scope.run(() => {
      initializeSmoothScroll(scope)
      initializeNavigationHover(scope)
      initializeProjectHero(scope, root.current)
      const initializeBody = () => {
        initializeNavigationVisibility(scope)
        initializeBackToTop(scope)
        initializeProjectText(scope, root.current)
        initializeProjectImages(scope, root.current)
        initializeProjectUsers(scope, root.current)
        root.current.classList.remove('project-text-pending')
      }
      if (document.documentElement.classList.contains('page-transition-arrival') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // Preparing a long article creates triggers and measures text. Wait for
        // the wave and hero to finish so that work cannot interrupt either.
        root.current.classList.add('project-text-pending')
        scope.on(root.current, 'project-hero-complete', initializeBody, { once: true })
      } else initializeBody()
    })
    return () => scope.dispose()
  }, [root])
}
