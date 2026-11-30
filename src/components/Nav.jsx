import Logo from './Logo'

export default function Nav() {
  return (
    <nav className="nav">
      <div className="nav-pill">
        <div className="nav-logo">
          <Logo />
        </div>
        <ul className="nav-links">
          <li><a href="#how">How it works</a></li>
          <li><a href="#types">Formats</a></li>
          <li><a href="#results">Results</a></li>
          <li><a href="#pricing">Pricing</a></li>
        </ul>
        <a href="#contact" className="nav-cta">Request demo</a>
      </div>
    </nav>
  )
}
