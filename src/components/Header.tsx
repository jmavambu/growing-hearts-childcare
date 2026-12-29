import { useEffect, useState } from 'react'
import { ArrowRight, Heart, Menu, Phone, X } from 'lucide-react'
import { center, navLinks } from '../data'

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Growing Hearts Childcare — back to top">
      <img
        className="brand-mark"
        src="/images/logo-mark.png"
        alt=""
        width="240"
        height="195"
      />
      <span className="brand-text">
        <span className="brand-name">
          <span className="brand-growing">growing</span>
          <span className="brand-hearts">hearts</span>
        </span>
        <span className="brand-sub">childcare</span>
      </span>
    </a>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <div className="topbar">
        <div className="container topbar-inner">
          <span className="topbar-left">
            <Heart size={14} fill="currentColor" aria-hidden="true" />
            Now enrolling for tours in Abilene, Texas
          </span>
          <div className="topbar-right">
            <a href={center.phoneHref}>
              <Phone size={14} aria-hidden="true" />
              {center.phoneDisplay}
            </a>
            <span className="topbar-divider" aria-hidden="true" />
            <span>{center.hoursShort}</span>
          </div>
        </div>
      </div>

      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container header-inner">
          <Brand />

          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a key={link.href} className="nav-link" href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              className="header-phone"
              href={center.phoneHref}
              aria-label={`Call Growing Hearts Childcare at ${center.phoneDisplay}`}
            >
              <Phone size={16} aria-hidden="true" />
              <span>{center.phoneDisplay}</span>
            </a>
            <a href="#tour" className="btn btn-primary btn-sm header-cta">
              Schedule a tour
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`} hidden={!open}>
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a key={link.href} className="mobile-link" href={link.href} onClick={closeMenu}>
                {link.label}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div className="mobile-menu-footer">
            <a href={center.phoneHref} className="btn btn-secondary btn-block" onClick={closeMenu}>
              <Phone size={17} aria-hidden="true" />
              {center.phoneDisplay}
            </a>
            <a href="#tour" className="btn btn-primary btn-block" onClick={closeMenu}>
              Schedule a tour
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <p>{center.hoursShort}</p>
          </div>
        </div>
      </header>
    </>
  )
}
