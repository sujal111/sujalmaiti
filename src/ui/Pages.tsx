import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  community,
  earlySpeaking,
  experience,
  exploring,
  hosting,
  openSource,
  openSourcePulls,
  profile,
  projects,
  talks,
  techBlogs,
  thoughtBlogs,
  tribe,
  type Article,
} from '../data/content'
import { GithubGraph } from './GithubGraph'
import { ProjectMock } from './ProjectMocks'

function PageIntro({ title, copy }: { title: string; copy: string }) {
  return (
    <header className="page-intro">
      <h1>{title}</h1>
      <p>{copy}</p>
    </header>
  )
}

export function WorkPage() {
  const years = useMemo(
    () => [...new Set(projects.map((project) => project.year))].sort((a, b) => Number(b) - Number(a)),
    [],
  )
  const [year, setYear] = useState('All')
  const visible = year === 'All' ? projects : projects.filter((project) => project.year === year)
  const groups =
    year === 'All'
      ? years.map((item) => ({
          year: item,
          items: projects.filter((project) => project.year === item),
        }))
      : [{ year, items: visible }]

  return (
    <section className="page-shell">
      <PageIntro title="Work" copy="Things I've built, that helped shape my craft." />

      <div className="work-filters" role="tablist" aria-label="Filter projects by year">
        {['All', ...years].map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={year === item}
            className={year === item ? 'is-active' : undefined}
            onClick={() => setYear(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {groups.map((group) => (
        <div key={group.year} className="work-year">
          <h3>{group.year}</h3>
          <div className="work-grid">
            {group.items.map((project) => {
              const index = projects.findIndex((item) => item.name === project.name)
              return (
                <article key={project.name} className="work-card">
                  <div className="work-card-head">
                    <div>
                      <h2>{project.name}</h2>
                      <p>{project.blurb}</p>
                    </div>
                    {project.links[0] ? (
                      <a href={project.links[0].href} target="_blank" rel="noreferrer" aria-label={project.name}>
                        ↗
                      </a>
                    ) : null}
                  </div>
                  <ul className="chips">
                    {project.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  {project.video ? (
                    <video
                      className="work-video"
                      controls
                      playsInline
                      preload="metadata"
                      poster={project.poster}
                    >
                      <source src={project.video} type="video/mp4" />
                    </video>
                  ) : (
                    <div className={`feature-stage tone-${index % 4}`}>
                      <ProjectMock name={project.name} />
                    </div>
                  )}
                  {project.significance || project.working ? (
                    <div className="work-explain">
                      {project.significance ? (
                        <p>
                          <strong>Why it matters.</strong> {project.significance}
                        </p>
                      ) : null}
                      {project.working ? (
                        <p>
                          <strong>How it works.</strong> {project.working}
                        </p>
                      ) : null}
                    </div>
                  ) : null}
                  {project.links.length ? (
                    <div className="work-links">
                      {project.links.map((link) => (
                        <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                          {link.label} ↗
                        </a>
                      ))}
                    </div>
                  ) : null}
                </article>
              )
            })}
          </div>
        </div>
      ))}

      <section id="opensource" className="oss-block">
        <p className="resume-kicker">Open source</p>
        <h2>{openSource.name}</h2>
        <p>{openSource.summary}</p>
        <div className="oss-links">
          <Link to="/opensource">See contributions ↗</Link>
          <a href={openSource.href} target="_blank" rel="noreferrer">
            {openSource.repo} ↗
          </a>
        </div>
      </section>

      <div className="resume">
        <p className="resume-kicker">{profile.role}</p>
        <h2>{profile.name}</h2>
        <p>
          SDE-2 at AT&amp;T. Backend applied AI, agentic systems, evaluations, and community work.
        </p>
        {experience.map((job) => (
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
                  {role.bullets.slice(0, 4).map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </article>
        ))}
      </div>

      <div className="github-block">
        <h2>GitHub</h2>
        <GithubGraph />
      </div>

      <section id="community" className="plain-block">
        <h2>Community</h2>
        {community.map((item) => (
          <article key={item.name}>
            <h3>
              <a href={item.href} target="_blank" rel="noreferrer">
                {item.name} ↗
              </a>
            </h3>
            {item.role ? <p className="muted">{item.role}</p> : null}
            <p>{item.body}</p>
            {'photo' in item && item.photo ? (
              <figure className="community-photo">
                <img src={item.photo.src} alt={item.photo.alt} />
                <figcaption>{item.photo.caption}</figcaption>
              </figure>
            ) : null}
          </article>
        ))}
        <article>
          <h3>{hosting.title}</h3>
          <p className="muted">{hosting.role}</p>
          <ul className="chips">
            {hosting.editions.map((edition) => (
              <li key={edition}>{edition}</li>
            ))}
          </ul>
          <p>{hosting.focus}</p>
          <figure className="community-photo host-photo">
            <img src={hosting.photo.src} alt={hosting.photo.alt} />
            <figcaption>{hosting.photo.caption}</figcaption>
          </figure>
        </article>
      </section>

      <section id="exploring" className="plain-block">
        <h2>Exploring</h2>
        {exploring.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </section>
    </section>
  )
}

function OpenSourceContributions() {
  return (
    <div className="oss-block">
      <p className="resume-kicker">vLLM</p>
      <h2>{openSource.name}</h2>
      <p>{openSource.summary}</p>
      <div className="oss-links">
        <a href={openSource.href} target="_blank" rel="noreferrer">
          {openSource.repo} ↗
        </a>
        <a href={openSource.pullsHref} target="_blank" rel="noreferrer">
          All pull requests ↗
        </a>
      </div>
      {(['Merged', 'Open', 'Closed'] as const).map((status) => (
        <div key={status} className="oss-group">
          <h3>
            {status} · {openSourcePulls.filter((pull) => pull.status === status).length}
          </h3>
          <ul>
            {openSourcePulls
              .filter((pull) => pull.status === status)
              .map((pull) => (
                <li key={pull.number}>
                  <a href={pull.href} target="_blank" rel="noreferrer">
                    <div>
                      <h4>{pull.title}</h4>
                      <p>
                        #{pull.number} · {pull.area}
                      </p>
                    </div>
                    <span>{pull.when}</span>
                  </a>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export function OpenSourcePage() {
  return (
    <section className="page-shell oss-page">
      <PageIntro
        title="Open source"
        copy="Pull requests and proposals on the vLLM Semantic Router."
      />
      <OpenSourceContributions />
    </section>
  )
}

function WritingList({ articles }: { articles: Article[] }) {
  const years = [...new Set(articles.map((article) => article.year))]

  return (
    <>
      {years.map((year) => (
        <div key={year} className="writing-year">
          <h3>{year}</h3>
          <ul>
            {articles
              .filter((article) => article.year === year)
              .map((article) => (
                <li key={article.href}>
                  <a href={article.href} target="_blank" rel="noreferrer">
                    <div>
                      <h2>{article.title}</h2>
                    </div>
                    <span>{article.date}</span>
                  </a>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </>
  )
}

export function WritingPage() {
  return (
    <section className="page-shell writing-page">
      <PageIntro
        title="Writing"
        copy="Product, business, and thought pieces on Substack. Tech notes on Hashnode."
      />

      <nav className="writing-jump" aria-label="Writing sections">
        <a href="#thought">Thought blogs</a>
        <a href="#tech">Tech blogs</a>
      </nav>

      <section id="thought" className="writing-section">
        <header className="writing-section-head">
          <p className="writing-kicker">Substack</p>
          <h2>Product, Business & Thought</h2>
          <p>Essays on thinking, work, products, and how decisions actually get made.</p>
          <a href={profile.substackProfile} target="_blank" rel="noreferrer">
            substack.com/@sujalmaiti123456 ↗
          </a>
        </header>
        <WritingList articles={thoughtBlogs} />
      </section>

      <section id="tech" className="writing-section">
        <header className="writing-section-head">
          <p className="writing-kicker">Hashnode</p>
          <h2>Tech Blogs</h2>
          <p>Engineering notes on agents, systems, frontend, and the craft of building.</p>
          <a href={profile.hashnode} target="_blank" rel="noreferrer">
            hashnode.com/@believer652 ↗
          </a>
        </header>
        <WritingList articles={techBlogs} />
      </section>
    </section>
  )
}

export function TalksPage() {
  const items = [
    ...talks.map((talk) => ({
      venue: talk.platform,
      title: talk.title,
      about: talk.about,
      when: talk.when,
      place: 'Bengaluru, India',
      href: talk.href,
    })),
    {
      venue: 'Research talk',
      title: earlySpeaking.title,
      about: earlySpeaking.about,
      when: earlySpeaking.when,
      place: 'Online',
      href: earlySpeaking.href,
    },
  ]

  return (
    <section className="page-shell">
      <PageIntro
        title="Talks"
        copy="Speaking, anchoring, hosting, and community rooms — including The Technology Tribe, MOSAIC, React Kolkata, and FOSS Bangalore."
      />

      <section className="tribe-block">
        <p className="resume-kicker">Community</p>
        <h2>{tribe.name}</h2>
        <p className="muted">{tribe.role}</p>
        <p>{tribe.body}</p>
        <p>{tribe.mosaic}</p>
        <div className="oss-links">
          <a href={tribe.href} target="_blank" rel="noreferrer">
            thetechnologytribe.com ↗
          </a>
          <a href={tribe.conferenceHref} target="_blank" rel="noreferrer">
            MOSAIC 2026 ↗
          </a>
        </div>
        <div className="tribe-photos">
          {tribe.photos.map((photo) => (
            <figure key={photo.src} className={photo.wide ? 'is-wide' : undefined}>
              <img src={photo.src} alt={photo.alt} />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="tribe-block host-block">
        <p className="resume-kicker">Conference Hosting & Emceeing</p>
        <h2>{hosting.title}</h2>
        <p className="muted">Role: {hosting.role}</p>
        <ul className="chips">
          {hosting.editions.map((edition) => (
            <li key={edition}>{edition}</li>
          ))}
        </ul>
        <p>{hosting.focus}</p>
        <figure className="community-photo host-photo">
          <img src={hosting.photo.src} alt={hosting.photo.alt} />
          <figcaption>{hosting.photo.caption}</figcaption>
        </figure>
      </section>

      {community
        .filter((item) => item.name === 'React Kolkata' || item.name === 'FOSS Bangalore')
        .map((item) => (
          <section key={item.name} className="tribe-block">
            <p className="resume-kicker">Community</p>
            <h2>{item.name}</h2>
            {item.role ? <p className="muted">{item.role}</p> : null}
            <p>{item.body}</p>
            <div className="oss-links">
              <a href={item.href} target="_blank" rel="noreferrer">
                {item.name} ↗
              </a>
            </div>
            {'photo' in item && item.photo ? (
              <figure className="community-photo">
                <img src={item.photo.src} alt={item.photo.alt} />
                <figcaption>{item.photo.caption}</figcaption>
              </figure>
            ) : null}
          </section>
        ))}

      <div className="talk-grid">
        {items.map((talk) => (
          <article key={talk.title} className="talk-card">
            <p className="talk-venue">{talk.venue}</p>
            <h2>{talk.title}</h2>
            <p>{talk.about}</p>
            <div className="talk-meta">
              <span>{talk.when}</span>
              <span>{talk.place}</span>
            </div>
            <a href={talk.href} target="_blank" rel="noreferrer">
              Watch / event ↗
            </a>
          </article>
        ))}
      </div>
      <div className="talk-cta">
        <p>I&apos;m here for balance.</p>
        <h2>Interested in having me speak at your event?</h2>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          Let&apos;s talk ↗
        </a>
      </div>
    </section>
  )
}
