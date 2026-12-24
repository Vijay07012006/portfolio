
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionTitle from '../components/SectionTitle';
import TimelineItem from '../components/TimelineItem';
import { TRAITS, PERSONAL_INFO, TIMELINE } from '../data/timeline';

export default function About() {
  useScrollReveal();

  return (
    <>
      {/* ── INTRO ── */}
      <section className="section-luxury">
        <div className="container">
          <div className="row g-5 align-items-center">

            {/* Profile frame */}
            <div className="col-lg-4 text-center reveal-left">
              <div className="d-flex justify-content-center mb-4">
                <div className="profile-frame">
                  {/* 🔥 Profile Image Added */}
                  <img
                    src="/assets/vijay-profile.webp"
                    width="400" height="400" decoding="async" fetchPriority="high"
                    alt="Vijay Kumar Chaudhary"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: "50%"
                    }}
                  />
                </div>
              </div>

              <h3 style={{ marginBottom: '0.2rem' }}>{PERSONAL_INFO.name}</h3>

              <p style={{ color: 'var(--color-gold)', fontSize: '0.82rem', letterSpacing: '2px', textTransform: 'uppercase' }}>
                MERN Full-Stack Developer
              </p>

              <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginTop: '6px' }}>
                <i className="fas fa-map-marker-alt me-2" style={{ color: 'var(--color-gold)' }}></i>
                Uttar Pradesh, India
              </p>
            </div>

            {/* Story */}
            <div className="col-lg-8 reveal-right">
              <SectionTitle level={1} eyebrow="About Me" heading="My Story" />

              <p className="about-intro-text mb-3">I'm an independent MERN full-stack developer who likes to understand how a system works before building it. My projects bring together responsive interfaces, Node.js APIs, MongoDB and PostgreSQL, authentication, and AI-assisted workflows.</p>
              <p className="about-intro-text mb-3">After Class 12, I spent two years preparing for JEE. In 2025, I began technical learning and completed six months of structured MERN internship training. I started independent development in March 2026 and am pursuing a BBA at IGNOU.</p>
              <p className="about-intro-text">My current focus is reliable software: tenant isolation, application security, clear documentation and regression testing. I use AI-assisted development to accelerate exploration and review, while validating the results through hands-on engineering.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="section-luxury section-alt">
        <div className="container">
          <SectionTitle
            eyebrow="Journey"
            heading="Detailed Learning Timeline"
            subtext="From JEE preparation to structured technical development."
          />

          <div className="row">
            <div className="col-lg-8">
              <div className="timeline-luxury">

                {TIMELINE.map(t=><TimelineItem key={t.title} {...t}/>)}
              </div>
            </div>

            {/* Why Hire Me & Work Ethic (UNCHANGED) */}
            <div className="col-lg-4">
              <div className="why-hire-card mb-4 reveal">
                <div className="section-eyebrow">Why Hire Me</div>
                <p style={{ color: '#ccc', lineHeight: '1.9', fontSize: '0.92rem' }}>
                  I bring structured problem-solving, hands-on implementation, and a willingness to explain and test my engineering decisions.
                </p>
                <p style={{ color: '#888', fontSize: '0.85rem', marginTop: '1rem' }}>
                  My JEE journey built resilience and analytical depth. My transition to tech was deliberate, thorough, and project-driven. My completed internship built practical foundations; my BBA adds business context.
                </p>
              </div>

              <div className="glass-card-static p-4 reveal">
                <div className="section-eyebrow">Work Ethic</div>
                <p style={{ color: '#888', fontSize: '0.85rem', lineHeight: '1.8', fontStyle: 'italic' }}>
                  Curiosity, consistency and a focus on understanding the fundamentals rather than just syntax.
                </p>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRAITS ── */}
      <section className="section-luxury">
        <div className="container">
          <SectionTitle eyebrow="Personal Qualities" heading="My Character & Mindset" />
          <div className="row g-3">
            {TRAITS.map((t) => (
              <div className="col-md-6 col-lg-3" key={t.title}>
                <div className="glass-card p-4 h-100 reveal-scale">
                  <i className={`fas ${t.icon} mb-3`} style={{ color: 'var(--color-gold)', fontSize: '1.5rem', display: 'block' }}></i>
                  <div style={{ color: 'var(--text-white)', fontWeight: 600, marginBottom: '0.4rem' }}>{t.title}</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.83rem', lineHeight: '1.7' }}>{t.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}