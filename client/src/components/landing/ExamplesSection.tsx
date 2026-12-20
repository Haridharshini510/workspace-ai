import type { CSSProperties } from 'react'
import { examples, longCopy } from '@/lib/landing-content'
import { SectionHeading } from './SectionHeading'
import { PixelGlyph } from './PixelGlyph'

const previews = ['post', 'email', 'product']

/** Six cards in two columns: copy card, mockup card, alternating. */
export function ExamplesSection() {
  return (
    <section id="examples" className="sec">
      <div className="wrap">
        <SectionHeading eyebrow={examples.eyebrow} title={examples.title} subtitle={longCopy.examples.subtitle} />

        <div className="ex-grid">
          {examples.items.map((item, i) => {
            const text = (
              <div className="ex-card rv" key={`t${i}`} style={{ '--d': `${i * 60}ms` } as CSSProperties}>
                <PixelGlyph shape={item.shape} tone={item.tone} size={32} />
                <h3>{item.title}</h3>
                <p>{longCopy.examples.items[i]}</p>
                <span className="ex-tags">{item.tags.join(' | ')}</span>
              </div>
            )
            const art = (
              <div className="ex-card art rv" key={`a${i}`} style={{ '--d': `${i * 60 + 60}ms` } as CSSProperties}>
                <span className="ex-label">{item.badge}</span>
                <div className="ex-art"><img src={`/verseo/${previews[i]}.png`} alt={item.title} loading="lazy" /></div>
              </div>
            )
            return i % 2 === 0 ? [text, art] : [art, text]
          })}
        </div>
      </div>
    </section>
  )
}
