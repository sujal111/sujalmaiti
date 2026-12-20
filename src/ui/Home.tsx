import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { experience, profile, projects, taglineWords } from '../data/content'
import { JourneyStory } from './JourneyStory'
import { ProjectMock } from './ProjectMocks'
import { asset } from '../asset'

const fade = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0 },
}

export function Home() {
  const [word, setWord] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWord((value) => (value + 1) % taglineWords.length)
    }, 2400)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <>
      <section className="hero">
        <motion.h1 initial="hidden" animate="show" variants={fade} transition={{ duration: 0.7 }}>
          I&apos;m Sujal
        </motion.h1>
        <motion.h1
          className="hero-last"
          initial="hidden"
          animate="show"
          variants={fade}
          transition={{ duration: 0.7, delay: 0.08 }}
        >
          Maiti
        </motion.h1>
        <motion.p
          className="hero-tag"
          initial={{ opacity: 0, filter: 'blur(12px)', y: 28 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          an engineer who cares about <strong>{taglineWords[word]}</strong>
        </motion.p>
        <a className="scroll-hint" href="#preface">
          ↓ scroll to explore
        </a>
      </section>

      <section className="section" id="preface">
        <h2>Preface</h2>
        <p className="section-sub">A note before the work</p>
        <div className="preface">
          <figure className="portrait">
            <img
              src={asset('/speaking.jpg')}
              alt="Sujal speaking in front of a slide titled Six mental models, one thread"
            />
          </figure>
          <div className="preface-card">
            <p>
              I&apos;m an SDE-2 at{' '}
              <Link to="/work">
                AT&amp;T <span aria-hidden="true">↗</span>
              </Link>
              , building production-grade agentic LLM systems and orchestration infrastructure.
            </p>
            <p>
              I care about how agents behave in production. The way retrieval, evaluation, and memory
              decide whether a system is useful or just fluent.
            </p>
            <p>
              Previously, as an SDE-1 at AT&amp;T, I owned a data product that processed 1.4M+
              customers a year as part of a $4B mobility promo. Before that, I interned at Wells
              Fargo.
            </p>
            <p>
              To me, great engineering is knowing why something should exist, not just how to ship
              it. Depth and breadth. Don&apos;t surrender the thinking.
            </p>
            <p>
              I write on{' '}
              <a href={profile.substack} target="_blank" rel="noreferrer">
                coder&apos;s Newsletter ↗
              </a>{' '}
              and{' '}
              <a href={profile.hashnode} target="_blank" rel="noreferrer">
                Hashnode ↗
              </a>
              , speak at React meetups, organise and anchor Technology Tribe meetups, and lead social
              media for MOSAIC and React Kolkata. I also contribute
              to{' '}
              <Link to="/opensource">
                vLLM Semantic Router <span aria-hidden="true">↗</span>
              </Link>
              .
            </p>
            <p>
              Read more about{' '}
              <Link to="/writing">the writing. ↗</Link>
            </p>
            <p className="sign">Sujal</p>
            <p className="place">{profile.location}</p>
            <p className="place">Dec 2026</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Featured Work</h2>
        <p className="section-sub">Highlights from the journey so far</p>
        <div className="featured-grid">
          {projects
            .filter((project) => project.year === '2026')
            .map((project, index) => (
            <Link
              key={project.name}
              to="/work"
              className={`feature-card ${index === 0 || index === 3 ? 'wide' : ''}`}
            >
              <div className="feature-label">
                <h5>
                  {project.name}
                  <small>{project.year}</small>
                </h5>
                <span>↗</span>
              </div>
              <div className={`feature-stage tone-${index}`}>
                {project.poster ? (
                  <img className="feature-poster" src={project.poster} alt={`${project.name} demo`} />
                ) : (
                  <ProjectMock name={project.name} />
                )}
              </div>
            </Link>
          ))}
        </div>
        <p className="more-soon">(more on the work page)</p>
      </section>

      <section className="section" id="consulting">
        <h2>Consulting</h2>
        <p className="section-sub">Tech consulting and student mentorship</p>
        <div className="consulting-list">
          {experience
            .filter((job) => job.type === 'Consulting' || job.type === 'Mentorship')
            .map((job) => (
              <article key={job.company} className="resume-job">
                <h3>
                  {job.href ? (
                    <a href={job.href} target="_blank" rel="noreferrer">
                      {job.company} ↗
                    </a>
                  ) : (
                    job.company
                  )}
                  {job.type ? ` · ${job.type}` : ''}
                </h3>
                {job.roles.map((role) => (
                  <div key={role.title + role.period}>
                    <p className="resume-period">
                      {role.title} · {role.period}
                    </p>
                    <ul>
                      {role.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </article>
            ))}
        </div>
      </section>

      <section className="section" id="journey">
        <h2>Journey</h2>
        <p className="section-sub">2026 back to 2022</p>
        <JourneyStory />
      </section>
    </>
  )
}
