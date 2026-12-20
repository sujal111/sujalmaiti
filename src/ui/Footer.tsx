import { profile } from '../data/content'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <h6>© 2026 {profile.name}</h6>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          Always building.
        </a>
      </div>
    </footer>
  )
}
