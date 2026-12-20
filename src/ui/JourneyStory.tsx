import { useEffect, useRef, useState } from 'react'
import { journey } from '../data/content'
import { useIsMobile, usePrefersReducedMotion } from '../hooks'
import { JourneyVisual } from './JourneyVisual'

export function JourneyStory() {
  const reduced = usePrefersReducedMotion()
  const mobile = useIsMobile()
  const [active, setActive] = useState(0)
  const stepRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const nodes = stepRefs.current.filter((node): node is HTMLElement => Boolean(node))
    if (!nodes.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        const index = Number(visible?.target.getAttribute('data-index'))
        if (!Number.isNaN(index)) setActive(index)
      },
      {
        rootMargin: mobile ? '-58% 0px -16% 0px' : '-38% 0px -42% 0px',
        threshold: [0.2, 0.45, 0.7],
      },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [mobile])

  const goTo = (index: number) => {
    setActive(index)
    stepRefs.current[index]?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'center',
    })
  }

  return (
    <div className="journey-story">
      <div className="journey-steps">
        {journey.map((item, index) => (
          <article
            key={item.year}
            ref={(node) => {
              stepRefs.current[index] = node
            }}
            data-index={index}
            className={`journey-step ${active === index ? 'is-active' : ''}`}
          >
            <button type="button" className="journey-step-hit" onClick={() => goTo(index)}>
              <p className="journey-step-kicker">
                {item.step} · {item.year}
              </p>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
            </button>
            <ul>
              {item.beats.map((beat) => (
                <li key={beat}>{beat}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="journey-stage">
        <JourneyVisual active={active} reduced={reduced} />
        <div className="journey-rail" role="tablist" aria-label="Journey years">
          {journey.map((item, index) => (
            <button
              key={item.year}
              type="button"
              role="tab"
              aria-selected={active === index}
              className={active === index ? 'is-active' : ''}
              onClick={() => goTo(index)}
            >
              {item.year}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
