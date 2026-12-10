import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="footer section-shell">
        <div>
          <a href="/#top" className="wordmark">
            Tushal Panara
          </a>
          <p>Shopify Developer &amp; CRO</p>
        </div>
        <div className="footer-links">
          <Link to="/work">Work</Link>
          <a href="/#services">Services</a>
          <a href="/#about">About</a>
          <a href="/#contact">Contact</a>
        </div>
        <div className="footer-social">
          <a href="tel:+919925239477">
            +91 99252 39477
          </a>

          <a href="mailto:tushalpanara@gmail.com">
            tushalpanara@gmail.com
          </a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Tushal Panara. All rights reserved.</span>
          <span>Built with intention.</span>
        </div>
      </footer>
  )
}

