import { NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <NavLink to="/home" className="brand" aria-label="Smartlogix Talent home">
          <span className="brand-mark">S</span>
          <span>Smartlogix<span className="brand-muted">talent</span></span>
        </NavLink>
        <nav className="nav-links">
          <NavLink to="/home" className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
          <NavLink to="/services" className={({ isActive }) => isActive ? 'active' : ''}>Services</NavLink>
          <NavLink to="/jobs" className={({ isActive }) => isActive ? 'active' : ''}>Job listings</NavLink>
          <NavLink to="/employee" className={({ isActive }) => isActive ? 'active' : ''}>For employees</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink>
        </nav>
        <a className="nav-cta">Partner with us <span>↗</span></a>
      </div>
    </header>
  )
}

export default Navbar
