import { useEffect, useLayoutEffect, useRef, useState } from 'react'

function menuWave(progress) {
  const amplitude = Math.sin(progress * Math.PI) * 10
  const edge = Array.from({ length: 25 }, (_, index) => {
    const x = 1 - index / 24
    const y = progress * 100 + Math.sin(x * Math.PI * 2 + progress * Math.PI) * amplitude
    return `${x * 100}% ${y}%`
  })
  return `polygon(0% 0%, 100% 0%, ${edge.join(',')})`
}

export default function SiteHeader({ homePath = '/', showLinks = true }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuVisible, setMenuVisible] = useState(false)
  const [mobile, setMobile] = useState(false)
  const header = useRef(null)
  const menuButton = useRef(null)
  const wave = useRef({ progress: 0 })
  const pendingAnchor = useRef(null)
  const menuActive = menuOpen || menuVisible

  useLayoutEffect(() => {
    const media = window.matchMedia('(max-width: 768px)')
    const sync = () => {
      setMobile(media.matches)
      setMenuOpen(false)
      setMenuVisible(false)
    }
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useLayoutEffect(() => {
    const panel = header.current?.querySelector('.nav_link-wrap')
    const gsap = window.gsap
    if (!panel || !gsap) return
    const links = panel.querySelectorAll('.nav_link')
    if (!mobile) {
      gsap.set([panel, ...links], { clearProps: 'clipPath,visibility,transform,opacity,willChange' })
      panel.inert = false
      wave.current.progress = 0
      return
    }
    panel.inert = !menuOpen
    if (!menuOpen && wave.current.progress === 0) {
      gsap.set(panel, { clipPath: menuWave(0), visibility: 'hidden' })
      gsap.set(links, { y: 28, opacity: 0 })
      const finish = gsap.delayedCall(0, () => setMenuVisible(false))
      return () => finish.kill()
    }
    if (menuOpen && wave.current.progress === 0) {
      gsap.set(links, { y: 28, opacity: 0 })
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      wave.current.progress = menuOpen ? 1 : 0
      gsap.set(panel, { clipPath: menuWave(wave.current.progress), visibility: menuOpen ? 'visible' : 'hidden', willChange: 'auto' })
      gsap.set(links, { y: 0, opacity: menuOpen ? 1 : 0 })
      const finish = gsap.delayedCall(0, () => { if (!menuOpen) setMenuVisible(false) })
      return () => finish.kill()
    }
    gsap.set(panel, { visibility: 'visible', willChange: 'clip-path' })
    // A fresh tween continues from the current edge on rapid open/close taps.
    const timeline = gsap.timeline({
      onComplete: () => {
        gsap.set(panel, { willChange: 'auto' })
        if (!menuOpen) {
          gsap.set(panel, { visibility: 'hidden' })
          setMenuVisible(false)
        }
      },
    })
    timeline.to(wave.current, {
      progress: menuOpen ? 1 : 0,
      duration: menuOpen ? 0.6 : 0.4,
      ease: menuOpen ? 'power2.out' : 'power2.inOut',
      onUpdate: () => gsap.set(panel, { clipPath: menuWave(wave.current.progress) }),
    }, 0)
    timeline.to(links, {
      y: menuOpen ? 0 : -18,
      opacity: menuOpen ? 1 : 0,
      duration: menuOpen ? 0.35 : 0.18,
      stagger: menuOpen ? 0.055 : 0.025,
      ease: 'power2.out',
    }, menuOpen ? 0.1 : 0)
    return () => timeline.kill()
  }, [menuOpen, mobile, showLinks])

  useEffect(() => {
    if (!menuActive) return
    const previousOverflow = document.body.style.overflow
    const lenis = window.lenis
    const wasStopped = lenis?.isStopped
    document.body.style.overflow = 'hidden'
    lenis?.stop()
    return () => {
      document.body.style.overflow = previousOverflow
      if (!wasStopped) lenis?.start()
    }
  }, [menuActive])

  useEffect(() => {
    if (menuActive || !pendingAnchor.current) return
    const url = pendingAnchor.current
    pendingAnchor.current = null
    history.pushState(history.state, '', url.href)
    if (window.lenis) window.lenis.scrollTo(decodeURIComponent(url.hash), { force: true })
    else document.getElementById(decodeURIComponent(url.hash.slice(1)))?.scrollIntoView({ behavior: 'smooth' })
  }, [menuActive])

  useEffect(() => {
    const escape = event => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
      if (event.key === 'Tab' && menuOpen) {
        const items = [...header.current.querySelectorAll('a[href], button')]
        const first = items[0]
        const last = items.at(-1)
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }
    const outside = event => {
      if (!header.current?.contains(event.target)) setMenuOpen(false)
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
    }
  }, [menuOpen])

  return (
    <div ref={header} className={`underlay-nav${menuOpen ? ' is-menu-open' : ''}${menuActive ? ' is-menu-active' : ''}`}>
      <nav className="underlay-nav__header">
        <div className="underlay-nav__bar">
          <div data-nav-bar-height="" className="underlay-nav__container">
            <div id="layout-nav-logo" className="nav_logo-wrap">
              <a aria-current="page" className="nav-logo inline-link is-current" href="/">
                <img src="/logo-k.png" width="40" height="40" alt="Khoa Pham" className="nav-logo-image" />
              </a>
            </div>
            {showLinks && <button ref={menuButton} className="nav-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="layout-nav-links" onClick={() => {
              if (!menuOpen) setMenuVisible(true)
              setMenuOpen(open => !open)
            }}>{menuOpen ? 'Close' : 'Menu'}</button>}
            {showLinks && <div id="layout-nav-links" className="nav_link-wrap" onClick={event => {
              const link = event.target.closest('a')
              if (!link) return
              const url = new URL(link.href, location.href)
              if (mobile && menuOpen && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && url.origin === location.origin && url.pathname === location.pathname && url.hash) {
                event.preventDefault()
                event.stopPropagation()
                pendingAnchor.current = url
                menuButton.current?.focus({ preventScroll: true })
              }
              setMenuOpen(false)
            }}>
              <a href={`${homePath}#top`} className="nav_link inline-link">
                <div data-split-hover="out" className="nav_link-text">Home</div>
                <div aria-hidden="true" data-split-hover="in" className="nav_link-text copia">Home</div>
              </a>
              <a href={`${homePath}#about`} className="nav_link inline-link">
                <div data-split-hover="out" className="nav_link-text">About Me</div>
                <div aria-hidden="true" data-split-hover="in" className="nav_link-text copia">About Me</div>
              </a>
              <a href={`${homePath}#career-journey`} className="nav_link inline-link">
                <div data-split-hover="out" className="nav_link-text">Career Journey</div>
                <div aria-hidden="true" data-split-hover="in" className="nav_link-text copia">Career Journey</div>
              </a>
              <a href={`${homePath}#contact`} className="nav_link inline-link">
                <div data-split-hover="out" className="nav_link-text">Contact</div>
                <div aria-hidden="true" data-split-hover="in" className="nav_link-text copia">Contact</div>
              </a>
            </div>}
          </div>
        </div>
      </nav>
    </div>
  )
}
