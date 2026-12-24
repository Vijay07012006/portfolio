// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import { FEATURED } from '../data/featured';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionTitle from '../components/SectionTitle';
import TimelineItem from '../components/TimelineItem';
import { PERSONAL_INFO, TRAITS, TIMELINE } from '../data/timeline';

const QUICK_STATS = [
  { n:'MERN', l:'Core stack' },
  { n:'6 mo', l:'Completed internship' },
  { n:'2026', l:'Independent developer' },
];
const HOME_TIMELINE = TIMELINE.slice(-4);

export default function Home() {

  useScrollReveal();

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero-section">
        <div className="grid-overlay"></div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="row align-items-center g-5">
            {/* Profile image */}
            <div className="col-lg-4 text-center order-lg-2">
              <div className="d-flex justify-content-center">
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
            </div>

            {/* Text content */}
            <div className="col-lg-8 order-lg-1">
              <div className="hero-eyebrow">
                <i className="fas fa-circle" style={{ fontSize: '7px', color: '#4caf50' }}></i>
                Open to full-time roles & freelance projects
              </div>

              <h1 className="hero-name mb-2">
                Vijay Kumar<br />
                <span className="hero-name-gold">Chaudhary</span>
              </h1>

              <div className="hero-typing-wrap">MERN Full-Stack Developer</div>

              <p className="hero-desc">
                I build responsive web applications, secure APIs, database-backed SaaS features and AI-assisted workflows. Independent developer specializing in React, Node.js, Express and MongoDB, with Next.js, TypeScript and PostgreSQL experience.
              </p>

              <div className="hero-cta-group">
                <Link to="/projects"  className="btn-luxury-gold"><i className="fas fa-code me-2"></i>View Projects</Link>
                <Link to="/contact"   className="btn-luxury-outline"><i className="fas fa-paper-plane me-2"></i>Contact Me</Link>
                <Link to="/resume"    className="btn-luxury-outline"><i className="fas fa-file-alt me-2"></i>View Resume</Link>
                <a
                  href="/assets/Vijay_Kumar_Developer_Resume.pdf"
                  download="Vijay_Kumar_Chaudhary_Resume.pdf"
                  className="btn-luxury-maroon"
                ><i className="fas fa-download me-2"></i>Download CV</a>
              </div>

              <div className="hero-stats">
                {QUICK_STATS.map((s) => (
                  <div className="hero-stat-item" key={s.l}>
                    <span className="hero-stat-number">{s.n}</span>
                    <span className="hero-stat-label">{s.l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator">
          <span>scroll</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      <section className="section-luxury section-alt"><div className="container">
        <SectionTitle eyebrow="Selected work" heading="Builds with real evidence" subtext="Independent software projects, live demos and work in progress." />
        <div className="row g-4">{FEATURED.filter(p=>p.featured).map(p=><div key={p.id} className="col-md-6"><ProjectCard project={p}/></div>)}</div>
        <div className="mt-4"><Link className="btn-luxury-outline" to="/projects">Explore all projects</Link> <Link className="btn-luxury-gold" to="/services">Work with me</Link></div>
      </div></section>
      {/* ── QUICK JOURNEY ── */}
      <section className="section-luxury section-alt">
        <div className="container">
          <SectionTitle
            eyebrow="Journey"
            heading="From Aspiration to Action"
            subtext="A quick snapshot of the path that shaped my mindset and skillset."
          />
          <div className="row">
            <div className="col-lg-8">
              <div className="timeline-luxury">
                {HOME_TIMELINE.map((t, i) => (
                  <TimelineItem key={i} {...t} />
                ))}
              </div>
            </div>
            <div className="col-lg-4">
              <div className="glass-card p-4">
                <div className="section-eyebrow mb-3">Current Focus</div>
                {[
                  'AI workflow automation and secure applications',
                  'MERN, Next.js, TypeScript and PostgreSQL',
                  // 'Learning Next.js & TypeScript',
                  'BBA — Business mindset development',
                  'Open to junior full-time and freelance roles',
                ].map((item) => (
                  <div key={item} className="d-flex gap-3 align-items-start mb-3">
                    <i className="fas fa-check" style={{ color: 'var(--color-gold)', marginTop: '3px', fontSize: '0.8rem', flexShrink: 0 }}></i>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRAITS PREVIEW ── */}
      <section className="section-luxury">
        <div className="container">
          <SectionTitle eyebrow="Character" heading="Why Work With Me?" />
          <div className="row g-3">
            {TRAITS.slice(0, 6).map((t) => (
              <div className="col-md-6 col-lg-4" key={t.title}>
                <div className="trait-item reveal">
                  <i className={`fas ${t.icon} trait-icon`}></i>
                  <div>
                    <div className="trait-title">{t.title}</div>
                    <div className="trait-desc">{t.desc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link to="/about" className="btn-luxury-outline">
              <i className="fas fa-user me-2"></i>Read Full Story
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
