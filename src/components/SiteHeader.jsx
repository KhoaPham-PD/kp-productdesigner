import { useEffect, useRef, useState } from 'react'

export default function SiteHeader({ homePath = '', showLinks = true }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const header = useRef(null)
  const menuButton = useRef(null)

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    const lenis = window.lenis
    const wasStopped = lenis?.isStopped
    document.body.style.overflow = 'hidden'
    lenis?.stop()
    return () => {
      document.body.style.overflow = previousOverflow
      if (!wasStopped) lenis?.start()
    }
  }, [menuOpen])

  useEffect(() => {
    const media = window.matchMedia('(max-width: 430px)')
    const reset = () => setMenuOpen(false)
    const escape = event => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    const outside = event => {
      if (!header.current?.contains(event.target)) setMenuOpen(false)
    }
    media.addEventListener('change', reset)
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    return () => {
      media.removeEventListener('change', reset)
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
    }
  }, [menuOpen])

  return (
    <div ref={header} className={`underlay-nav${menuOpen ? ' is-menu-open' : ''}`}>
      <nav className="underlay-nav__header">
        <div className="underlay-nav__bar">
          <div data-nav-bar-height="" className="underlay-nav__container">
            <div id="layout-nav-logo" className="nav_logo-wrap">
              <a aria-current="page" className="nav-logo inline-link is-current" href="/en">
                <img src="/logo-k.png" width="40" height="40" alt="Khoa Pham" className="nav-logo-image" />
              </a>
            </div>
            {showLinks && <button ref={menuButton} className="nav-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="layout-nav-links" onClick={() => setMenuOpen(open => !open)}>{menuOpen ? 'Close' : 'Menu'}</button>}
            {showLinks && <div id="layout-nav-links" className="nav_link-wrap" onClick={event => { if (event.target.closest('a')) setMenuOpen(false) }}>
              <a href={`${homePath}#top`} className="nav_link inline-link">
                <div data-split-hover="out" className="nav_link-text">Home</div>
                <div aria-hidden="true" data-split-hover="in" className="nav_link-text copia">Home</div>
              </a>
              <a href={`${homePath}#projects`} className="nav_link inline-link">
                <div data-split-hover="out" className="nav_link-text">About Me</div>
                <div aria-hidden="true" data-split-hover="in" className="nav_link-text copia">About Me</div>
              </a>
              <a href={`${homePath}#services`} className="nav_link inline-link">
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
