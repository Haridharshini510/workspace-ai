import { useState } from 'react'
import { CtaSection } from '@/components/landing/CtaSection'
import { LandingButton } from '@/components/landing/LandingButton'
import { Footer } from '@/components/landing/Footer'
import { LandingNav } from '@/components/landing/LandingNav'
import { TestimonialsSection } from '@/components/landing/TestimonialsSection'
import { useReveal } from '@/components/landing/motion'
import { brand } from '@/lib/landing-content'
import legal from '@/lib/legal-template.json'

const titles = {
  'contact-us': 'Contact Us',
  'privacy-policy': 'Privacy Policy',
  'terms-of-service': 'Terms of Service',
  '404': '404',
}

function ContactPanel() {
  const [preview, setPreview] = useState(false)
  return (
    <div className="contact-panel">
      <div>
        <p>[ get in touch ]</p>
        <h2>Tell us what you’re building</h2>
        <p>Share a few details and the Verseo team will point you toward the fastest way to create, refine, and publish better content.</p>
        <a href={'mailto:' + brand.email}>{brand.email}</a>
      </div>
      <form onSubmit={event => { event.preventDefault(); setPreview(true) }}>
        <label>Full Name<input required placeholder="Jane Smith" autoComplete="name" /></label>
        <label>Email Address<input required type="email" placeholder="jane@framer.com" autoComplete="email" /></label>
        <label>Subject<input required placeholder="How can we help?" /></label>
        <label>Message<textarea required rows={6} placeholder="Tell us a little about what you need…" /></label>
        <button type="submit" className="btn">Submit</button>
        {preview && <p role="status">Preview only. Your message has not been sent.</p>}
      </form>
    </div>
  )
}

export default function PublicPage({ page }: { page: keyof typeof titles }) {
  useReveal()
  const contact = page === 'contact-us'
  const missing = page === '404'
  return (
    <div className="lp">
      <div className="frame" aria-hidden="true" />
      <LandingNav />
      <main>
        <section className="public-hero">
          <div className="hero-stars" aria-hidden="true" />
          <div className="wrap">
            <p className="eyebrow">[ {contact ? 'contact' : missing ? 'page not found' : 'legal'} ]</p>
            <h1 className="h1 rv">{titles[page]}</h1>
            <p className="sub rv">{contact
              ? 'Have a question, want to see Verseo in action, or need help choosing the right workflow? Send us a note and we’ll get back to you soon.'
              : missing ? 'It seems you’ve reached a page that doesn’t exist. Head back to the homepage or use the navigation above to continue exploring.'
              : 'Last updated: June 2026'}</p>
            {contact ? <ContactPanel /> : missing ? (
              <div className="hero-btns"><LandingButton href="/">Back to Home Page</LandingButton></div>
            ) : (
              <article className="legal-copy">
                {legal[page].map((line, i) => /^\d+\./.test(line) ? <h2 key={i}>{line}</h2> : <p key={i}>{line}</p>)}
              </article>
            )}
          </div>
        </section>
        {contact && <TestimonialsSection />}
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
