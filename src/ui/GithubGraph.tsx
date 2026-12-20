import { useEffect, useState } from 'react'
import { profile } from '../data/content'

type Day = { date: string; count: number; level: number }

export function GithubGraph() {
  const [days, setDays] = useState<Day[]>([])
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true
    fetch(`https://github-contributions-api.jogruber.de/v4/${profile.githubUser}?y=last`)
      .then((res) => {
        if (!res.ok) throw new Error('graph failed')
        return res.json() as Promise<{ contributions: Day[] }>
      })
      .then((data) => {
        if (active) setDays(data.contributions ?? [])
      })
      .catch(() => {
        if (active) setFailed(true)
      })
    return () => {
      active = false
    }
  }, [])

  if (failed) {
    return (
      <a href={profile.github} target="_blank" rel="noreferrer" className="graph-fallback">
        <img
          src={`https://ghchart.rshah.org/2c002a/${profile.githubUser}`}
          alt="GitHub contribution chart"
        />
        <span>Open GitHub profile</span>
      </a>
    )
  }

  return (
    <div className="graph-wrap">
      <div className="graph" role="img" aria-label="GitHub contribution graph">
        {days.map((day) => (
          <span
            key={day.date}
            className={`cell l${Math.min(day.level, 4)}`}
            title={`${day.date}: ${day.count}`}
          />
        ))}
      </div>
      <p className="graph-hint">Swipe to see the full year</p>
    </div>
  )
}
