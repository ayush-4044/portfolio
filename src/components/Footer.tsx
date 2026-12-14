import { contact, profile } from '../data/profile'
import './Footer.css'

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-inner">
        <p className="foot-name" aria-hidden="true">
          {profile.name.first} <span className="outline">{profile.name.last}</span>
        </p>
        <div className="foot-row">
          <p className="caption">
            {profile.role} · {profile.location}
          </p>
          <ul className="foot-links">
            <li>
              <a href={`mailto:${contact.email}`}>Email</a>
            </li>
            <li>
              <a href={contact.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={contact.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href="#top">Back to top ↑</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
