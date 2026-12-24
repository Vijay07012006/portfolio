// src/components/Navbar.jsx
import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { PERSONAL_INFO } from '../data/timeline';

const NAV_LINKS = [
  { path: '/',            label: 'Home'       },
  { path: '/about',       label: 'About'      },
  { path: '/skills',      label: 'Skills'     },
  { path: '/projects',    label: 'Projects'   },
  { path: '/experience',  label: 'Experience' },
  { path: '/resume',      label: 'Resume'     },
  { path: '/services', label: 'Services' },
  { path: '/github',      label: 'GitHub'     },
  { path: '/contact',     label: 'Contact'    },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Close mobile menu on route change */
  useEffect(() => setMenuOpen(false), [location]);

  return (
    <nav className={`navbar navbar-expand-xl navbar-luxury fixed-top ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        {/* Brand */}
        <NavLink to="/" className="navbar-brand navbar-brand-luxury">VKC</NavLink>

        {/* Availability Badge (desktop) */}
        <span className="nav-badge nav-availability d-none d-xxl-inline-flex me-2">
          <i className="fas fa-circle me-2" style={{ fontSize: '6px', color: '#4caf50' }}></i>
          Available for work
        </span>

        {/* Toggler */}
        <button
          className="navbar-toggler navbar-toggler-luxury"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="portfolio-navigation"
        >
          <i className={`fas ${menuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
        </button>

        {/* Nav Links */}
        <div id="portfolio-navigation" className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-0">
            {NAV_LINKS.map((link) => (
              <li className="nav-item" key={link.path}>
                <NavLink
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  end={link.path === '/'}
                  className={({ isActive }) => `nav-link nav-link-luxury ${isActive ? 'active' : ''}`}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          {/* Badge mobile */}
          <div className="d-xxl-none mt-3 ms-2">
            <span className="nav-badge">
              <i className="fas fa-circle me-2" style={{ fontSize: '6px', color: '#4caf50' }}></i>
              Open to Opportunities
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
