
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionTitle from '../components/SectionTitle';
import TimelineItem from '../components/TimelineItem';
import { TRAITS, PERSONAL_INFO } from '../data/timeline';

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
                    src="/assets/vijay(1).jpg"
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
                MERN Stack Developer
              </p>

              <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginTop: '6px' }}>
                <i className="fas fa-map-marker-alt me-2" style={{ color: 'var(--color-gold)' }}></i>
                Lucknow, Uttar Pradesh
              </p>
            </div>

            {/* Story */}
            <div className="col-lg-8 reveal-right">
              <SectionTitle eyebrow="About Me" heading="My Story" />

              <p className="about-intro-text mb-3">
                After completing Intermediate in 2023, I dedicated myself fully to preparing for <strong>JEE Mains and JEE Advanced</strong> for two years. During this period, my entire focus was competitive exam preparation — no technical studies.
              </p>

              <p className="about-intro-text mb-3">
                Those two years built strong analytical ability, disciplined study habits, consistency, patience, and structured problem-solving thinking — qualities that now define my approach to software development.
              </p>

              <p className="about-intro-text mb-3">
                In <strong>June 2025</strong>, I officially started my technical journey. I began with <strong>C programming</strong> to understand logic deeply, followed by <strong>Data Structures and Algorithms in C</strong> to strengthen my core problem-solving foundation.
              </p>

              <p className="about-intro-text mb-3">
                After building strong logic fundamentals, I transitioned into <strong>HTML, CSS, and JavaScript</strong>, creating multiple real-world projects. Then I progressed to <strong>Bootstrap</strong> for responsive UI development and <strong>React.js</strong> for modern frontend architecture.
              </p>

              <p className="about-intro-text">
                Currently, I am advancing into the complete <strong>MERN Stack</strong> — learning <strong>Node.js, Express.js, MongoDB, and JWT authentication</strong> to become a strong full-stack developer. Alongside this, I started <strong>BBA in January 2026</strong> to build business understanding with technical skills.
              </p>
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

                <TimelineItem
                  year="2023 - 2025"
                  title="JEE Mains & Advanced Preparation"
                  description="Dedicated two full years purely to competitive exam preparation. Developed analytical thinking, structured problem-solving approach, discipline, patience, and consistency."
                />

                <TimelineItem
                  year="June 2025"
                  title="Started Technical Learning"
                  description="Began learning C programming to build deep logical understanding."
                />

                <TimelineItem
                  year="2025"
                  title="Logic Building & DSA in C"
                  description="Focused on Data Structures and Algorithms in C to strengthen problem-solving skills."
                />

                <TimelineItem
                  year="Late 2025"
                  title="Frontend Development"
                  description="Learned HTML, CSS, JavaScript and built multiple practical projects to understand real-world web development."
                />

                <TimelineItem
                  year="2026"
                  title="React & MERN Stack"
                  description="Progressed into React.js and backend technologies including Node.js, Express.js, MongoDB, and JWT authentication."
                />

              </div>
            </div>

            {/* Why Hire Me & Work Ethic (UNCHANGED) */}
            <div className="col-lg-4">
              <div className="why-hire-card mb-4 reveal">
                <div className="section-eyebrow">Why Hire Me</div>
                <p style={{ color: '#ccc', lineHeight: '1.9', fontSize: '0.92rem' }}>
                  I bring something rare: <strong style={{ color: 'var(--color-gold)' }}>structured thinking from JEE preparation</strong> combined with hands-on full-stack development skills. I don't just follow tutorials — I understand the fundamentals deeply and apply them to real problems.
                </p>
                <p style={{ color: '#888', fontSize: '0.85rem', marginTop: '1rem' }}>
                  My JEE journey built resilience and analytical depth. My transition to tech was deliberate, thorough, and project-driven. My internship gave me real team experience. My BBA gives me business awareness.
                </p>
              </div>

              <div className="glass-card-static p-4 reveal">
                <div className="section-eyebrow">Work Ethic</div>
                <p style={{ color: '#888', fontSize: '0.85rem', lineHeight: '1.8', fontStyle: 'italic' }}>
                  "I approach every project with the same discipline I used for JEE preparation — consistent daily effort, deep focus, and never stopping until I truly understand the concept, not just the syntax."
                </p>
                <p style={{ color: 'var(--color-gold)', fontSize: '0.78rem', letterSpacing: '1px', marginTop: '1rem' }}>— Vijay Kumar Chaudhary</p>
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