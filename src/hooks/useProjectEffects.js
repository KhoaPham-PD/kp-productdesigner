import { useLayoutEffect } from 'react'
import { createEffectScope } from '../animations/createEffectScope.js'
import { initializeSmoothScroll } from '../animations/smoothScroll.js'
import { initializeNavigationHover } from '../animations/navigationHover.js'
import { initializeNavigationVisibility } from '../animations/navigationVisibility.js'
import { initializeBackToTop } from '../animations/backToTop.js'
import { initializeProjectText } from '../animations/projectText.js'
import { initializeProjectUsers } from '../animations/projectUsers.js'

export function useProjectEffects(root) {
  useLayoutEffect(() => {
    const scope = createEffectScope(root.current)
    scope.run(() => {
      initializeSmoothScroll(scope)
      initializeNavigationHover(scope)
      initializeNavigationVisibility(scope)
      initializeBackToTop(scope)
      initializeProjectText(scope, root.current)
      initializeProjectUsers(scope, root.current)
    })
    return () => scope.dispose()
  }, [root])
}
