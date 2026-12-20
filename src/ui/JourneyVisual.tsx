import { motion } from 'framer-motion'
import { journey } from '../data/content'

const layers = [...journey].reverse()

const scenes: Record<string, { kicker: string; nodes: string[] }> = {
  '2026': { kicker: 'Insight', nodes: ['RAG', 'Evals', 'Memory', 'Agents'] },
  '2025': { kicker: 'Applied AI', nodes: ['SDE-2', 'Talks', 'Host', 'Lead'] },
  '2024': { kicker: 'Speak wider', nodes: ['1.4M', 'Talks', 'FOSS', 'Breadth'] },
  '2023': { kicker: 'Production', nodes: ['WF', 'AT&T', 'Promo', 'FOSS'] },
  '2022': { kicker: 'Open build', nodes: ['Pay', 'Chain', 'DApps'] },
}

function IsoPlate({
  year,
  title,
  active,
  reduced,
  index,
}: {
  year: string
  title: string
  active: boolean
  reduced: boolean
  index: number
}) {
  return (
    <svg className="iso-plate" viewBox="0 0 320 150" aria-hidden="true">
      <polygon
        points="160,18 300,78 160,138 20,78"
        className={active ? 'iso-top is-active' : 'iso-top'}
      />
      <polygon points="20,78 160,138 160,150 20,90" className="iso-left" />
      <polygon points="300,78 160,138 160,150 300,90" className="iso-right" />
      {[0, 1, 2, 3, 4, 5].map((tile) => {
        const col = tile % 3
        const row = Math.floor(tile / 3)
        const x = 118 + col * 28 - row * 18
        const y = 58 + col * 12 + row * 16
        return (
          <motion.rect
            key={tile}
            x={x}
            y={y}
            width="16"
            height="10"
            rx="2"
            className="iso-tile"
            animate={
              reduced || !active
                ? { opacity: 0.45 }
                : { opacity: [0.35, 1, 0.35] }
            }
            transition={
              reduced
                ? undefined
                : { duration: 2, delay: tile * 0.12 + index * 0.05, repeat: Infinity }
            }
          />
        )
      })}
      <text x="160" y="52" textAnchor="middle" className="iso-year-label">
        {year}
      </text>
      <text x="160" y="118" textAnchor="middle" className="iso-title-label">
        {title.length > 28 ? `${title.slice(0, 26)}…` : title}
      </text>
    </svg>
  )
}

export function JourneyVisual({
  active,
  reduced,
}: {
  active: number
  reduced: boolean
}) {
  const current = journey[active] ?? journey[0]
  const scene = scenes[current.year] ?? scenes['2026']
  const activeLayer = journey.length - 1 - active

  return (
    <div className="journey-visual">
      <div className="journey-iso" aria-hidden="true">
        <motion.div
          className="iso-stack"
          animate={reduced ? undefined : { y: [0, -10, 0] }}
          transition={reduced ? undefined : { duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          {layers.map((item, index) => {
            const lift = index === activeLayer ? -18 : 0
            return (
              <motion.div
                key={item.year}
                className={`iso-slot ${index === activeLayer ? 'is-active' : ''}`}
                animate={{
                  y: index * -46 + lift,
                  scale: index === activeLayer ? 1.04 : 0.96,
                  opacity: index === activeLayer ? 1 : 0.78,
                }}
                transition={{ type: 'spring', stiffness: 150, damping: 20 }}
                style={{ zIndex: index + 1 }}
              >
                <IsoPlate
                  year={item.year}
                  title={item.title}
                  active={index === activeLayer}
                  reduced={reduced}
                  index={index}
                />
              </motion.div>
            )
          })}
          <motion.div
            className="iso-orb"
            animate={
              reduced
                ? { x: 36, y: 28 }
                : { x: [24, 210, 120, 24], y: [36, 70, 150, 36] }
            }
            transition={reduced ? undefined : { duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>

      <div className="journey-scene-card">
        <p className="journey-visual-step">
          {current.step} · {current.year} · {scene.kicker}
        </p>
        <h3>{current.title}</h3>
        <div className="journey-flow">
          {scene.nodes.map((node, index) => (
            <motion.div
              key={`${current.year}-${node}`}
              className="journey-flow-node"
              initial={reduced ? false : { opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: reduced ? 0 : index * 0.08, duration: 0.28 }}
            >
              <span>{node}</span>
              {index < scene.nodes.length - 1 ? (
                <motion.i
                  animate={reduced ? undefined : { scaleX: [0.4, 1, 0.4], opacity: [0.35, 1, 0.35] }}
                  transition={
                    reduced ? undefined : { duration: 1.6, delay: index * 0.15, repeat: Infinity }
                  }
                />
              ) : null}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
