import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const isActive = (path) => location.pathname === path;
  const initiativesActive = ['/initiatives', '/get-involved', '/volunteer', '/partner', '/empanel'].includes(location.pathname);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="wrap navbar__inner">
        <Link to="/" className="navbar__mark">
          <img src="/assets/logo-icon.png" alt="Work With Dignity" className="navbar__mark-icon" />
          Work With Dignity
        </Link>
        <nav className="navbar__links">
          <Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link>
          <Link to="/about" className={isActive('/about') ? 'active' : ''}>Who We Are</Link>

          <div className="navbar__dropdown" ref={dropdownRef}>
            <button
              type="button"
              className={`navbar__dropdown-trigger ${initiativesActive ? 'active' : ''}`}
              onClick={() => setDropdownOpen((v) => !v)}
              aria-expanded={dropdownOpen}
            >
              Our Initiatives
              <svg
                className={`navbar__dropdown-caret ${dropdownOpen ? 'is-open' : ''}`}
                width="10" height="10" viewBox="0 0 10 10" fill="none"
              >
                <path d="M1.5 3.5L5 7L8.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className={`navbar__dropdown-menu ${dropdownOpen ? 'is-open' : ''}`}>
              <Link to="/initiatives">SUPER 20 Initiatives</Link>
              <Link to="/get-involved">Get Involved</Link>
              <Link to="/volunteer">Volunteer</Link>
              <Link to="/partner">Partner With Us</Link>
              <Link to="/empanel">NGO Empanelment</Link>
            </div>
          </div>
        </nav>
        <Link to="/get-involved" className="btn btn--primary navbar__cta">Donate</Link>
      </div>
    </header>
  );
}

export default Navbar;
