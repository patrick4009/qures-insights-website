import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-label">Get in touch</p>
        <h2 className="footer-headline">Start your brief.</h2>

        <div className="footer-bottom">
          <div className="footer-meta">
            <Logo size="sm" />
            <a href="mailto:hello@qures-insights.com" className="footer-email" style={{ marginTop: 12 }}>
              hello@qures-insights.com
            </a>
            <span className="footer-copy">© QuRes 2026. All rights reserved.</span>
          </div>
          <div className="footer-ctas">
            <a href="#contact" className="btn btn-primary">Request a demo →</a>
            <a href="#hero" className="btn btn-secondary">Try the wizard ↑</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
