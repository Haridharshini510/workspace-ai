import type { CSSProperties } from 'react'
import { longCopy, results } from '@/lib/landing-content'
import { SectionHeading } from './SectionHeading'
import { PixelGlyph } from './PixelGlyph'
import { LandingButton } from './LandingButton'
import { useCountUp } from './motion'

function Stat({ label, value, body, delay }: { label: string; value: string; body: string; delay: number }) {
  const { ref, text } = useCountUp(value)
  return (
    <div className="stat">
      <p className="label">{label}</p>
      <p className="num rv" style={{ '--d': `${delay}ms` } as CSSProperties}>
        <span ref={ref}>{text}</span>
      </p>
      <p>{body}</p>
    </div>
  )
}

/** Left: "stay in the flow" card. Right: publish panel, two counters, app row. */
export function ResultsSection() {
  return (
    <section id="results" className="sec">
      <div className="wrap">
        <SectionHeading eyebrow={results.eyebrow} title={[results.title]} subtitle={longCopy.results.subtitle} />

        <div className="res-row">
          <div className="res-left rv">
            <div className="res-left-card">
              <span className="res-brand">
                <PixelGlyph shape="blob" tone="ink" size={20} />
                Verseo
              </span>
              <div className="res-left-body">
                <h3>{results.left.title}</h3>
                <p>{longCopy.results.leftBody}</p>
                <p className="res-kick">{results.left.kicker}</p>
                <LandingButton className="btn" href="/contact-us">
                  {results.left.cta}
                </LandingButton>
              </div>
            </div>
          </div>

          <div className="res-panel rv" style={{ '--d': '80ms' } as CSSProperties}>
            <div className="res-head">
              <PixelGlyph shape="corners" tone="lavender" size={32} />
              <div>
                <h3>{results.panel.title}</h3>
                <p>{results.panel.subtitle}</p>
              </div>
              <span className="res-icons">
                <span>B</span>
                <span>I</span>
                <span>↺</span>
                <span>⤓</span>
              </span>
            </div>

            <div>
              <div className="res-stats">
                {results.panel.stats.map((s, i) => (
                  <Stat key={s.label} label={s.label} value={s.value} body={longCopy.results.stats[i]} delay={i * 120} />
                ))}
              </div>

              <div className="res-foot">
                <h3>{results.panel.footerTitle}</h3>
                <p>{results.panel.footerSubtitle}</p>
                <div className="apps">
                  {Array.from({ length: 18 }, (_, i) => (
                    <span className="app" key={i}>
                      <img width="40" height="40" alt="" src={`/verseo/app${i % 9}.${i % 9 < 3 ? 'svg' : 'png'}`} />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
