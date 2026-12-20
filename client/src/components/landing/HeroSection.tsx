import type { CSSProperties } from 'react'
import { hero, heroGlyphs, longCopy } from '@/lib/landing-content'
import { LandingButton } from './LandingButton'
import { PixelGlyph } from './PixelGlyph'

const CHIP_DOTS = ['#8fa3d8', '#8fc99a', '#e8c48a', '#a8a8d8']

export function HeroSection() {
  return (
    <section id="top" className="hero">
      <div className="hero-stars" aria-hidden="true" />
      <div className="hero-wash grid-wash" aria-hidden="true" />
      <div className="hero-glyphs" aria-hidden="true">
        {heroGlyphs.map((g, i) => (
          <PixelGlyph
            key={i}
            className="glyph"
            shape={g.shape}
            tone={g.tone}
            size={g.size}
            style={{ left: `${g.x * 100}%`, top: `${g.y * 100}%`, opacity: i < 3 ? 0.04 : 0.45 } as CSSProperties}
          />
        ))}
      </div>

      <div className="wrap hero-inner">
        <p className="eyebrow rv">
          <span>[</span>
          <span>{hero.eyebrow}</span>
          <span>]</span>
        </p>

        <h1 className="h1 rv" style={{ '--d': '0ms' } as CSSProperties}>
          {hero.title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>

        <p className="hero-sub rv" style={{ '--d': '100ms' } as CSSProperties}>
          {longCopy.hero}
        </p>

        <div className="hero-btns rv" style={{ '--d': '200ms' } as CSSProperties}>
          <LandingButton href="/contact-us">{hero.primary}</LandingButton>
          <LandingButton variant="secondary" href="/contact-us">
            {hero.secondary}
          </LandingButton>
        </div>

        <div className="hero-stage">
          <div className="promptbar rv" style={{ '--d': '0ms' } as CSSProperties}>
            <div className="prompt-input">
              <span className="spark">✦</span>
              {hero.promptPlaceholder}
            </div>
            <div className="prompt-chips">
              {hero.chips.map((chip, i) => (
                <span key={chip} className={'chip' + (i === 0 ? ' on' : '')}>
                  <span className="dot" style={{ color: CHIP_DOTS[i % CHIP_DOTS.length] }} />
                  {chip}
                </span>
              ))}
              <span className="send" aria-hidden="true">
                <span style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <i style={{ height: 10 }} />
                  <i style={{ height: 16 }} />
                  <i style={{ height: 10 }} />
                </span>
              </span>
            </div>
          </div>

          <div className="hero-mock">
            <img src="/verseo/dashboard.png" width="2151" height="720" alt="Verseo content editor" fetchPriority="high" />
          </div>
        </div>
      </div>
    </section>
  )
}
