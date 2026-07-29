import { NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <NavLink to="/jobs" className="brand" aria-label="Smartlogix Talent home">
          <span className="brand-mark">S</span>
          <span>Smartlogix<span className="brand-muted">talent</span></span>
        </NavLink>
        <a className="nav-cta">Partner with us <span>↗</span></a>
      </div>
    </header>
  )
}

export default Navbar
