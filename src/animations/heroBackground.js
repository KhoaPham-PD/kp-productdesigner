// One WebGL scene per element, shared across StrictMode's cleanup/setup probe.
const backgrounds = import.meta.hot
  ? (import.meta.hot.data.backgrounds ??= new WeakMap())
  : new WeakMap()

function destroyWhenReady(record) {
  if (record.users || record.destroyed) return
  const planes = record.scenes.flatMap(scene => scene.layers?.flatMap(layer => layer.getPlanes?.() || []) || [])
  // The vendor resolves init before its plane onReady callbacks have run.
  // Keep its renderer alive until those callbacks finish; never patch vendor code.
  if (planes.some(plane => !plane.userData?.isReady)) {
    record.destroyFrame = requestAnimationFrame(() => destroyWhenReady(record))
    return
  }
  record.destroyed = true
  for (const scene of record.scenes) scene.destroy()
  backgrounds.delete(record.element)
}

export function initializeHeroBackground(scope) {
  const element = document.querySelector('.unicorn_scene-wrap')
  if (!element) return
  let record = backgrounds.get(element)
  if (!record) {
    record = { element, users: 0, scenes: [], promise: null, timer: 0, destroyFrame: 0, destroyed: false }
    backgrounds.set(element, record)
    record.start = () => {
      if (record.timer || record.promise || !record.users) return
      record.timer = setTimeout(() => {
        record.timer = 0
        if (!record.users) return
        record.promise = window.UnicornStudio.init().then(scenes => {
          record.scenes = scenes.filter(scene => scene.element === element)
          if (!record.users) destroyWhenReady(record)
        }).catch(error => {
          if (record.users) console.error('Unable to initialize the hero background:', error)
        })
      }, 0)
    }
  }
  record.users++
  // Shader compilation must not compete with the Welcome handoff. Returning
  // visits dispatch this immediately; first visits dispatch after the slide.
  scope.on(document, 'loaderExited', () => record.start())
  if (record.destroyFrame) cancelAnimationFrame(record.destroyFrame)
  if (record.promise) {
    element.setAttribute('data-us-initialized', 'true')
    if (record.scenes[0]) element.setAttribute('data-scene-id', record.scenes[0].id)
  }
  scope.add(() => {
    record.users--
    // StrictMode re-acquires the same element before this task executes.
    setTimeout(() => {
      if (record.users) return
      if (record.timer) clearTimeout(record.timer)
      if (record.promise) record.promise.then(() => destroyWhenReady(record))
      else backgrounds.delete(element)
    }, 0)
  })
}
