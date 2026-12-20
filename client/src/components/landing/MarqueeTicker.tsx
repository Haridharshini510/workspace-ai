import { logoStrip } from '@/lib/landing-content'

export function MarqueeTicker() {
  const row = [...logoStrip.logos, ...logoStrip.logos, ...logoStrip.logos, ...logoStrip.logos]
  return (
    <section className="strip" aria-label={logoStrip.caption}>
      <p className="strip-caption rv">{logoStrip.caption}</p>
      <div className="logo-window" aria-hidden="true">
        <div className="marquee">
          {row.map((name, i) => (
            <span className="logo-cell" key={`${name}-${i}`}>
              <img src={`/verseo/logo${i % 5}.svg`} alt="" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
