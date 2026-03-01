// src/pages/Experience.jsx
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionTitle from '../components/SectionTitle';

const RESPONSIBILITIES = [
  { icon: 'fa-desktop',      text: 'Built responsive and interactive UI components using React.js and Bootstrap 5.' },
  { icon: 'fa-lock',         text: 'Implemented JWT authentication system with secure login, register, and token management.' },
  { icon: 'fa-shield-halved',text: 'Built protected routes and role-based access control for different user types.' },
  { icon: 'fa-plug',         text: 'Designed and integrated REST APIs with Express.js and connected them to React frontend.' },
  { icon: 'fa-code-branch',  text: 'Maintained Git workflow — feature branching, pull requests, code reviews, and merging.' },
  { icon: 'fa-cubes',        text: 'Applied clean architecture principles: modular components, separation of concerns.' },
  { icon: 'fa-users',        text: 'Collaborated with team members using Agile-style iterative development cycles.' },
  { icon: 'fa-magnifying-glass-chart', text: 'Debugged production issues and optimized API response times and database queries.' },
];

const TECH_USED = ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Bcrypt', 'REST API', 'Bootstrap 5', 'Git', 'GitHub', 'CSS3'];

export default function Experience() {
  useScrollReveal();

  return (
    <section className="section-luxury">
      <div className="container">
        <SectionTitle eyebrow="Work Experience" heading="Professional Experience" />

        <div className="row g-4">
          {/* Main Internship Card */}
          <div className="col-lg-8">
            <div className="exp-card reveal">
              <div className="exp-role-badge"><i className="fas fa-circle me-2" style={{ fontSize: '7px', color: '#4caf50' }}></i>Current Role</div>

              <div className="row align-items-start g-3 mb-4">
                <div className="col-sm-8">
                  <h3 className="exp-role-title">MERN Stack Intern</h3>
                  <p className="exp-company">Softpro India, Lucknow</p>
                  <p className="exp-duration"><i className="fas fa-calendar me-2"></i>June 2025 – February 2026 (8 months)</p>
                </div>
                <div className="col-sm-4 text-sm-end">
                  <span style={{
                    background: 'rgba(212,175,55,0.1)',
                    border: '1px solid rgba(212,175,55,0.25)',
                    color: 'var(--color-gold)',
                    padding: '6px 14px',
                    borderRadius: '2px',
                    fontSize: '0.72rem',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                  }}>On-Site · Lucknow</span>
                </div>
              </div>

              <div style={{ borderTop: '1px solid rgba(212,175,55,0.1)', paddingTop: '1.5rem' }}>
                <div className="section-eyebrow mb-3">Responsibilities</div>
                {RESPONSIBILITIES.map((r) => (
                  <div key={r.text} className="d-flex gap-3 align-items-start mb-3">
                    <i className={`fas ${r.icon}`} style={{ color: 'var(--color-gold)', marginTop: '3px', flexShrink: 0, fontSize: '0.9rem' }}></i>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.65' }}>{r.text}</span>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px solid rgba(212,175,55,0.1)', paddingTop: '1.5rem', marginTop: '0.5rem' }}>
                <div className="section-eyebrow mb-3">Technologies Used</div>
                <div>{TECH_USED.map((t) => <span key={t} className="tech-badge">{t}</span>)}</div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-lg-4">
            {/* Key Projects */}
            <div className="glass-card p-4 mb-4 reveal">
              <div className="section-eyebrow mb-3">Key Projects at Softpro</div>
              {['SoftproInnovation Platform', 'Client Portfolio Websites', 'REST API Backend Systems', 'Authentication Module', 'Admin Dashboard UI'].map((p) => (
                <div key={p} className="d-flex gap-3 align-items-center mb-3">
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-gold)', flexShrink: 0 }}></div>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.87rem' }}>{p}</span>
                </div>
              ))}
            </div>

            {/* Soft Skills */}
            <div className="glass-card p-4 mb-4 reveal">
              <div className="section-eyebrow mb-3">Professional Skills Gained</div>
              {['Code review etiquette', 'Client requirement gathering', 'Deadline & sprint management', 'Technical documentation', 'Team communication'].map((s) => (
                <div key={s} className="d-flex gap-3 align-items-center mb-3">
                  <i className="fas fa-check" style={{ color: 'var(--color-gold)', fontSize: '0.75rem', flexShrink: 0 }}></i>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.87rem' }}>{s}</span>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="glass-card-static p-4 reveal" style={{ border: '1px solid rgba(230,126,34,0.2)' }}>
              <span style={{ background: 'rgba(230,126,34,0.1)', color: 'var(--color-orange)', fontSize: '0.68rem', letterSpacing: '2px', textTransform: 'uppercase', padding: '4px 12px', borderRadius: '2px' }}>Education</span>
              <h5 style={{ marginTop: '0.8rem', marginBottom: '0.3rem', fontSize: '1rem' }}>BBA (Bachelor of Business Administration)</h5>
              <p style={{ color: 'var(--color-orange)', fontSize: '0.82rem' }}>Started — January 2026</p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.83rem', marginTop: '0.7rem', lineHeight: '1.75' }}>
                Combining technology with business mindset. Goal: become a developer who understands markets, users, and product strategy — not just code.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
