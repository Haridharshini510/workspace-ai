import { howItWorks, longCopy } from '@/lib/landing-content'
import { SectionHeading } from './SectionHeading'
import { useNarrow, useScrollProgress } from './motion'

export function ProcessSection() {
  const { ref, p } = useScrollProgress<HTMLDivElement>(95)
  const narrow = useNarrow()
  const idx = narrow ? 0 : p < 0.38 ? 0 : p < 0.72 ? 1 : 2

  return (
    <section id="how-it-works" className="hiw">
      <div className="hiw-sky" aria-hidden="true" />
      <div className="hiw-clouds" aria-hidden="true" />

      <div className="wrap hiw-head">
        <SectionHeading eyebrow={howItWorks.eyebrow} title={howItWorks.title} subtitle={longCopy.howItWorks.subtitle} />
      </div>

      <div className="hiw-pin" ref={ref}>
        <div className="hiw-sticky">
          <div className="wrap hiw-grid">
            <div className="steps">
              {howItWorks.steps.map((step, i) => (
                <div key={step.label} className={'step' + (i === idx ? ' on' : '')}>
                  <div className="step-card">
                    <span className="step-label">{step.label}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{longCopy.howItWorks.steps[i]}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="hiw-stage">
              <p className="hiw-caption">{howItWorks.captions[idx]}</p>

              <div className="panel">
                <div className="panel-col side" aria-hidden="true">
                  {[0, 1, 2].map((i) => (
                    <div className="panel-cell" key={i}>
                      <span />
                    </div>
                  ))}
                </div>

                <div className="panel-col mid">
                  <div className="panel-cell" aria-hidden="true">
                    <span />
                  </div>
                  <div className="panel-cell core">
                    {howItWorks.panels.map((shot, i) => (
                      <div className={'panel-shot' + (i === idx ? ' on' : '')} key={shot.src}>
                        <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} />
                      </div>
                    ))}
                  </div>
                  <div className="panel-cell" aria-hidden="true">
                    <span />
                  </div>
                </div>

                <div className="panel-col side" aria-hidden="true">
                  {[0, 1, 2].map((i) => (
                    <div className="panel-cell" key={i}>
                      <span />
                    </div>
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
