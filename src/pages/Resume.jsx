
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionTitle from '../components/SectionTitle';
import { PERSONAL_INFO } from '../data/timeline';
import { SKILL_CATEGORIES } from '../data/skills';

export default function Resume() {
  useScrollReveal();

  return (
    <section className="section-luxury">
      <div className="container">
        <SectionTitle
          eyebrow="Resume"
          heading="Curriculum Vitae"
          subtext="Professional profile of Vijay Kumar Chaudhary — MERN Stack Developer, Lucknow."
        />

        <div className="row g-4">
          {/* Resume Preview */}
          <div className="col-lg-7">
            <div className="resume-preview-box reveal">
              <div
                className="d-flex justify-content-between align-items-center p-3"
                style={{ borderBottom: '1px solid rgba(212,175,55,0.15)' }}
              >
                <span
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.78rem',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                  }}
                >
                  <i
                    className="fas fa-file-pdf me-2"
                    style={{ color: 'var(--color-gold)' }}
                  ></i>
                  Resume PDF Preview
                </span>

                <a
                  href="/assets/Resume - Vijay-2.pdf"
                  download="Vijay_Kumar_Chaudhary_Resume.pdf"
                  className="btn-luxury-gold"
                  style={{ padding: '8px 20px', fontSize: '0.75rem' }}
                >
                  <i className="fas fa-download me-2"></i>Download
                </a>
              </div>

              <div className="resume-placeholder">
                <i
                  className="fas fa-file-alt"
                  style={{
                    fontSize: '4rem',
                    color: 'rgba(212,175,55,0.2)',
                  }}
                ></i>

                <p style={{ fontSize: '0.9rem' }}>Resume PDF</p>

                <p
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--text-muted)',
                    textAlign: 'center',
                    maxWidth: '280px',
                  }}
                >
                  Your resume is ready to preview and download.
                </p>

                <a
                  href="/assets/Resume - Vijay-2.pdf"
                  download="Vijay_Kumar_Chaudhary_Resume.pdf"
                  className="btn-luxury-gold mt-2"
                  style={{ padding: '12px 28px' }}
                >
                  <i className="fas fa-download me-2"></i>Download Resume
                </a>
              </div>
            </div>
          </div>

          {/* Details Sidebar */}
          <div className="col-lg-5">
            {/* Career Objective */}
            <div className="career-objective-box mb-4 reveal">
              <div className="section-eyebrow mb-2">Career Objective</div>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  lineHeight: '1.85',
                  fontSize: '0.9rem',
                }}
              >
                Seeking a MERN Stack Developer role where I can apply my
                hands-on experience in React, Node.js, MongoDB, and REST API
                development to build impactful, scalable web applications.
                Committed to continuous learning and contributing meaningfully
                to a professional team.
              </p>
            </div>

            {/* Academic Timeline */}
            <div className="glass-card-static p-4 mb-4 reveal">
              <div className="section-eyebrow mb-3">
                Academic Background
              </div>

              {[
                {
                  year: '2021',
                  title: 'High School (Class 10th)',
                  detail:
                    'Completed with strong Maths & Science foundation.',
                },
                {
                  year: '2023',
                  title: 'Intermediate (Class 12th)',
                  detail:
                    '2 years JEE Mains & Advanced preparation — built analytical mindset.',
                },
                {
                  year: '2026',
                  title: 'BBA (Ongoing)',
                  detail:
                    'Started January 2026. Combining tech with business education.',
                },
              ].map((a) => (
                <div
                  key={a.year}
                  className="d-flex gap-3 mb-3 align-items-start"
                >
                  <div
                    style={{
                      background: 'rgba(212,175,55,0.1)',
                      color: 'var(--color-gold)',
                      fontSize: '0.72rem',
                      padding: '4px 8px',
                      borderRadius: '2px',
                      flexShrink: 0,
                      letterSpacing: '1px',
                      marginTop: '2px',
                    }}
                  >
                    {a.year}
                  </div>

                  <div>
                    <div
                      style={{
                        color: 'var(--text-white)',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                      }}
                    >
                      {a.title}
                    </div>

                    <div
                      style={{
                        color: 'var(--text-muted)',
                        fontSize: '0.8rem',
                      }}
                    >
                      {a.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Skills Summary */}
            <div className="glass-card-static p-4 mb-4 reveal">
              <div className="section-eyebrow mb-3">Skills Summary</div>

              {SKILL_CATEGORIES.slice(0, 2).map((cat) => (
                <div key={cat.id} className="mb-3">
                  <div
                    style={{
                      color: 'var(--color-gold)',
                      fontSize: '0.72rem',
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      marginBottom: '6px',
                    }}
                  >
                    {cat.title}
                  </div>

                  <div>
                    {cat.skills.map((s) => (
                      <span key={s.name} className="tech-badge">
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Strengths */}
            <div className="glass-card-static p-4 reveal">
              <div className="section-eyebrow mb-3">Strengths</div>

              {[
                'Strong analytical & problem-solving ability',
                'Self-motivated and growth-oriented',
                'Quick learner with deep-dive approach',
                'Team collaboration with clean communication',
                'Business + Tech balanced thinking',
              ].map((s) => (
                <div
                  key={s}
                  className="d-flex gap-3 align-items-start mb-2"
                >
                  <i
                    className="fas fa-star"
                    style={{
                      color: 'var(--color-gold)',
                      fontSize: '0.7rem',
                      marginTop: '5px',
                      flexShrink: 0,
                    }}
                  ></i>

                  <span
                    style={{
                      color: 'var(--text-secondary)',
                      fontSize: '0.85rem',
                    }}
                  >
                    {s}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-5 reveal">
          <p
            style={{
              color: 'var(--text-muted)',
              marginBottom: '1.5rem',
              fontSize: '0.9rem',
            }}
          >
            Ready to discuss opportunities? Let's connect.
          </p>

          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="btn-luxury-gold"
            >
              <i className="fas fa-envelope me-2"></i>Email Me
            </a>

            <a
              href={`tel:${PERSONAL_INFO.phone}`}
              className="btn-luxury-outline"
            >
              <i className="fas fa-phone me-2"></i>Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}