// src/components/Footer.jsx
import { Link } from 'react-router-dom';
import { PERSONAL_INFO } from '../data/timeline';

export default function Footer() {
  return (
    <footer className="footer-luxury">
      <div className="container">
        <div className="row align-items-center gy-4">
          {/* Brand */}
          <div className="col-md-4">
            <div className="footer-logo mb-2">VKC</div>
            <p className="mb-1" style={{ color: '#555', fontSize: '0.85rem' }}>{PERSONAL_INFO.name}</p>
            <p style={{ color: '#444', fontSize: '0.78rem', lineHeight: '1.6' }}>
              MERN Stack Developer &bull; Lucknow, U.P.<br />
              MERN Stack Developer in Lucknow, Uttar Pradesh
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 text-md-center">
            <div className="d-flex justify-content-md-center gap-4 flex-wrap">
              {['/about', '/skills', '/projects', '/contact'].map((p) => (
                <Link
                  key={p}
                  to={p}
                  className="hover-underline"
                  style={{ color: '#555', fontSize: '0.78rem', letterSpacing: '1.5px', textTransform: 'uppercase' }}
                >
                  {p.replace('/', '')}
                </Link>
              ))}
            </div>
          </div>

          {/* Social */}
          <div className="col-md-4 text-md-end">
            <div className="d-flex gap-3 justify-content-md-end mb-2">
              <a href={PERSONAL_INFO.github}   target="_blank" rel="noreferrer" className="social-icon-btn"><i className="fab fa-github"></i></a>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="social-icon-btn"><i className="fab fa-linkedin-in"></i></a>
              <a href={PERSONAL_INFO.whatsapp} target="_blank" rel="noreferrer" className="social-icon-btn"><i className="fab fa-whatsapp"></i></a>
              <a href={`mailto:${PERSONAL_INFO.email}`}        className="social-icon-btn"><i className="fas fa-envelope"></i></a>
            </div>
            <p style={{ color: '#333', fontSize: '0.75rem' }}>
              &copy; {new Date().getFullYear()} Vijay Kumar Chaudhary
            </p>
            <p style={{ color: '#2a2a2a', fontSize: '0.72rem' }}>
              Crafted with <span style={{ color: 'var(--color-gold)' }}>dedication</span> &amp; React
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
