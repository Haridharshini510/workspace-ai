import { useState } from 'react'
import { brand, footer, linkFor } from '@/lib/landing-content'
import { longCopy } from '@/lib/landing-content'
import { PixelMark } from './PixelGlyph'

/** Four-cell footer: brand + contact, then newsletter / resources / nav / social. */
export function Footer() {
  const [mail, setMail] = useState('')

  const [notice, setNotice] = useState(false)
  return (
    <footer className="foot">
      <div className="foot-clouds" aria-hidden="true" />
      <div className="foot-grid">
        <div className="foot-cell">
          <span className="foot-brand">
            <PixelMark size={40} />
            {brand.name}
          </span>
          <p className="foot-blurb">{longCopy.footer.blurb}</p>
        </div>
        <div className="foot-cell foot-contact">
          <p className="foot-label">[ {footer.contactLabel} ]</p>
          <a className="foot-mail" href={`mailto:${brand.email}`}>
            {brand.email}
          </a>
        </div>
      </div>

      <div className="foot-cols">
        <div className="foot-col">
          <h4>[ {footer.newsletterLabel} ]</h4>
          <h5>{footer.newsletterTitle}</h5>
          <form
            className="news"
            onSubmit={(e) => {
              e.preventDefault()
              setNotice(true)
            }}
          >
            <input
              required type="email"
              value={mail}
              onChange={(e) => setMail(e.target.value)}
              placeholder={brand.newsletterPlaceholder}
              aria-label={footer.newsletterLabel}
            />
            <button type="submit">{footer.newsletterCta}</button>
          </form>
          {notice && <p role="status">Newsletter signup is unavailable in this preview.</p>}
        </div>

        {footer.columns.map((col) => (
          <div className="foot-col" key={col.label}>
            <h4>[ {col.label} ]</h4>
            <nav className="foot-links">
              {col.links.map((link) => (
                <a key={link} href={linkFor(link)}>
                  {link}
                </a>
              ))}
            </nav>
          </div>
        ))}
      </div>

      <div className="foot-bottom">
        <span>{footer.copyright}</span>
        <a className="mid" href="https://framer.link/yulia95">
          <PixelMark size={14} />
          {footer.builtWith}
        </a>
        <a className="end" href="https://tvorbadesign.com/">{footer.createdBy}</a>
      </div>
    </footer>
  )
}
