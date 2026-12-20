import { useState } from 'react'
import { Link } from 'react-router-dom'
import { journey, yearReview } from '../data/content'
import { useIsMobile, usePointer, usePrefersReducedMotion } from '../hooks'
import { JourneyWorld } from '../scene/JourneyWorld'

export function Journey({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState(0)
  const mobile = useIsMobile()
  const reduced = usePrefersReducedMotion()
  const pointer = usePointer()
  const current = journey[active] ?? journey[0]

  return (
    <section className={`page journey ${compact ? 'journey-home' : ''}`}>
      <header className="page-header">
        <p className="kicker">2026 → 2022</p>
        <h1>Journey</h1>
        <p className="section-copy">
          An animated 4D stack of the last five years, starting from now and moving back.
        </p>
      </header>

      <div className="journey-hero">
        <div className="journey-canvas" aria-hidden="true">
          <JourneyWorld active={active} pointer={pointer} reduced={reduced} mobile={mobile} />
        </div>
        <div className="journey-hero-copy">
          <p className="journey-year">{current.year}</p>
          <h2>{current.title}</h2>
          <p>{current.summary}</p>
          {compact ? (
            <ul>
              {current.beats.map((beat) => (
                <li key={beat}>{beat}</li>
              ))}
            </ul>
          ) : null}
          <div className="year-rail" role="tablist" aria-label="Journey years">
            {journey.map((item, index) => (
              <button
                key={item.year}
                type="button"
                role="tab"
                aria-selected={active === index}
                className={active === index ? 'is-active' : ''}
                onClick={() => setActive(index)}
              >
                {item.year}
              </button>
            ))}
          </div>
        </div>
      </div>

      {compact ? (
        <p className="journey-more">
          <Link className="text-link" to="/journey">
            Open the full journey →
          </Link>
        </p>
      ) : (
        <>
          <div className="journey-steps">
            {journey.map((item, index) => (
              <article
                key={item.year}
                className={`journey-card tone-${item.tone} ${active === index ? 'is-active' : ''}`}
              >
                <p className="journey-index">
                  {item.step} <span>{item.year}</span>
                </p>
                <h2>{item.title}</h2>
                <p>{item.summary}</p>
                <ul>
                  {item.beats.map((beat) => (
                    <li key={beat}>{beat}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="year-review">
            <p className="kicker">{yearReview.kicker}</p>
            <h2>{yearReview.title}</h2>
            <p>{yearReview.lede}</p>
            <div className="year-grid">
              {yearReview.chapters.map((chapter) => (
                <article key={chapter.when} className="panel">
                  <p className="muted">{chapter.when}</p>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.text}</p>
                </article>
              ))}
            </div>
            <p>{yearReview.complimentary}</p>
            <a className="text-link" href={yearReview.href} target="_blank" rel="noreferrer">
              Read the 2026 essay →
            </a>
          </div>
        </>
      )}
    </section>
  )
}
