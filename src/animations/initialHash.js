/** Resolve cross-page anchors after fonts, images and scroll effects settle. */
export function initializeInitialHash(scope) {
  let id
  try { id = decodeURIComponent(window.location.hash.slice(1)) } catch { return }
  const target = document.getElementById(id)
  if (!id || !target) return

  let cancelled = false
  let ready = false
  const cancel = () => { cancelled = true }
  scope.on(window, 'hashchange', cancel)
  scope.on(window, 'wheel', cancel, { passive: true })
  scope.on(window, 'touchstart', cancel, { passive: true })
  scope.on(window, 'pointerdown', cancel, { passive: true })
  scope.on(window, 'keydown', event => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Tab'].includes(event.key)) cancel()
  })

  const align = () => {
    if (!ready || cancelled || scope.disposed) return
    window.lenis?.resize()
    window.lenis?.scrollTo(target, { immediate: true, force: true })
  }
  window.ScrollTrigger.addEventListener('refresh', align)
  scope.add(() => window.ScrollTrigger.removeEventListener('refresh', align))

  // Images before the destination must reserve their final height before aligning.
  const images = [...document.querySelectorAll('img')].filter(image =>
    image.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING,
  )
  const imageReady = images.map(image => {
    image.loading = 'eager'
    return image.decode().catch(() => {})
  })
  scope.on(document, 'loaderComplete', () => {
    Promise.all([document.fonts.ready, ...imageReady]).then(() => {
      if (cancelled || scope.disposed) return
      scope.requestFrame(() => scope.requestFrame(() => {
        ready = true
        window.ScrollTrigger.refresh()
      }))
    })
  })
}
