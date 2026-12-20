import { useEffect, useState } from 'react'
import { brand, nav, linkFor } from '@/lib/landing-content'
import { PixelMark } from './PixelGlyph'

import { LandingButton } from './LandingButton'

/** Logo left, five anchors centred, one solid button right. Collapses to a
 *  burger + sheet below 1200. */
export function LandingNav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const close = () => setOpen(false)
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') close() }
    window.addEventListener('keydown', escape)
    window.addEventListener('resize', close)
    return () => { window.removeEventListener('keydown', escape); window.removeEventListener('resize', close) }
  }, [])

  return (
    <>
      <header className={'nav' + (open ? ' open' : '')}>
        <div className="wrap nav-in">
          <a href="/" className="brand" onClick={() => setOpen(false)}>
            <PixelMark size={26} />
            <span className="brand-name">{brand.name}</span>
          </a>

          <nav className="nav-links">
            {nav.links.map((label) => (
              <a key={label} href={linkFor(label)} className="nav-link">
                {label}
              </a>
            ))}
          </nav>

          <LandingButton href="https://framer.link/W76dZzY" className="nav-cta">
            {nav.cta}
          </LandingButton>

          <button
            className="burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={'mobile-menu' + (open ? ' open' : '')}>
        {nav.links.map((label) => (
          <a key={label} href={linkFor(label)} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a href="https://framer.link/W76dZzY" className="btn" onClick={() => setOpen(false)}>
          {nav.cta}
        </a>
      </div>
    </>
  )
}
