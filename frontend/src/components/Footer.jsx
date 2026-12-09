import { ArrowUpRight, Github, Linkedin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../data/portfolio.js'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div>
            <p className="eyebrow">Have something in mind?</p>
            <h2>Let’s make it <span>matter.</span></h2>
          </div>
          <Link className="footer-contact" to="/contact">
            Start a conversation <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="footer-bottom">
          <Link to="/" className="brand brand--footer">
            <span className="brand__mark">d.</span>
            <span>devconnect</span>
          </Link>
          <p>Designed & built with care · © {new Date().getFullYear()} {profile.name}</p>
          <div className="footer-socials" aria-label="Social links">
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={17} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={17} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
