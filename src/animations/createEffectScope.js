/** Own every side effect for one mounted portfolio, including StrictMode remounts. */
export function createEffectScope(root) {
  const context = window.gsap.context(() => {}, root)
  const cleanups = [], splits = [], frames = new Set(), timers = new Set()
  const attributes = [document.body, root, ...root.querySelectorAll('*')].map(node => [
    node, [...node.attributes].map(attribute => [attribute.name, attribute.value]),
  ])
  let disposed = false
  const scope = {
    get disposed() { return disposed },
    run(callback) { if (!disposed) context.add(callback) },
    add(cleanup) { cleanups.push(cleanup); return cleanup },
    on(target, type, handler, options) {
      function listener(...args) {
        if (disposed) return
        const receiver = this
        context.add(() => handler.apply(receiver, args))
      }
      target.addEventListener(type, listener, options)
      cleanups.push(() => target.removeEventListener(type, listener, options))
      return listener
    },
    requestFrame(callback) {
      if (disposed) return 0
      const id = requestAnimationFrame(time => {
        frames.delete(id)
        if (!disposed) callback(time)
      })
      frames.add(id)
      return id
    },
    cancelFrame(id) { frames.delete(id); cancelAnimationFrame(id) },
    delay(callback, duration) {
      const id = setTimeout(() => {
        timers.delete(id)
        if (!disposed) callback()
      }, duration)
      timers.add(id)
      return id
    },
    clearDelay(id) { timers.delete(id); clearTimeout(id) },
    split(target, options) {
      const split = new window.SplitText(target, options)
      splits.push(split)
      return split
    },
    matchMedia() {
      const media = window.gsap.matchMedia()
      cleanups.push(() => media.revert())
      return media
    },
    intersectionObserver(callback) {
      const observer = new IntersectionObserver((...args) => { if (!disposed) callback(...args) })
      cleanups.push(() => observer.disconnect())
      return observer
    },
    resizeObserver(callback) {
      const observer = new ResizeObserver((...args) => { if (!disposed) callback(...args) })
      cleanups.push(() => observer.disconnect())
      return observer
    },
    dispose() {
      if (disposed) return
      disposed = true
      frames.forEach(cancelAnimationFrame)
      timers.forEach(clearTimeout)
      for (const cleanup of cleanups.reverse()) cleanup()
      context.revert()
      for (const split of splits.reverse()) split.revert()
      for (const [node, original] of attributes) {
        for (const attribute of [...node.attributes]) node.removeAttribute(attribute.name)
        for (const [name, value] of original) node.setAttribute(name, value)
      }
    },
  }
  return scope
}
