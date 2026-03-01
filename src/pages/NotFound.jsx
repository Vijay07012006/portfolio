// src/pages/NotFound.jsx
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="not-found-section">
      <div className="text-center">
        <div className="not-found-number">404</div>
        <h2 style={{ marginTop: '1rem', marginBottom: '0.5rem' }}>Page Not Found</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.95rem' }}>
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="btn-luxury-gold">
          <i className="fas fa-home me-2"></i>Back to Home
        </Link>
      </div>
    </section>
  );
}
