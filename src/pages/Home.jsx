// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { useTyping } from '../hooks/useTyping';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionTitle from '../components/SectionTitle';
import TimelineItem from '../components/TimelineItem';
import { PERSONAL_INFO, TRAITS } from '../data/timeline';

const TYPING_TEXTS = [
  'MERN Stack Developer',
  'React Developer',
  'Full Stack Enthusiast',
  'Problem Solver',
];

const QUICK_STATS = [
  { n: '5',  l: 'Months Coding'    },
  { n: '15+', l: 'JS Projects'     },
  { n: '4+',  l: 'React Projects'  },
  { n: '8mo', l: 'Internship'      },
];

const HOME_TIMELINE = [
  {
    date: '2021',
    title: 'Completed Class 10th',
    body: 'Successfully completed High School with strong focus on Mathematics and Science subjects.',
  },
  {
    date: '2023',
    title: 'Completed Class 12th',
    body: 'Finished Intermediate education and decided to prepare for competitive engineering entrance exams.',
  },
  {
    date: '2023 – 2025',
    title: 'JEE Mains & Advanced Preparation',
    body: 'Dedicated two full years completely to JEE preparation. Built analytical thinking, structured problem-solving mindset, discipline, patience, and strong mental consistency.',
  },
  {
    date: '22 June 2025',
    title: 'Started MERN Stack Internship',
    body: 'Officially enrolled in MERN Stack internship at Softpro India. Began structured technical learning journey from scratch.',
  },
  {
    date: 'Mid 2025',
    title: 'Frontend Foundations',
    body: 'Learned HTML, CSS, JavaScript and Bootstrap. Built multiple frontend and logic-based projects to strengthen core web fundamentals.',
  },
  {
    date: 'Late 2025',
    title: 'Logic Building, C & DSA',
    body: 'Studied C programming and Data Structures & Algorithms to strengthen core programming logic and problem-solving ability.',
  },
  {
    date: 'Early 2026',
    title: 'React Development',
    body: 'Transitioned into React.js and built dynamic, component-based frontend applications.',
  },
  {
    date: '2026 – Present (February)',
    title: 'Backend & MERN Stack',
    body: 'Currently learning and building backend systems using Node.js, Express.js, MongoDB, JWT authentication and REST APIs as part of full MERN stack development.',
    highlight: true,
  },
];

export default function Home() {
  const typedText = useTyping(TYPING_TEXTS);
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
            </div>

            {/* Text content */}
            <div className="col-lg-8 order-lg-1">
              <div className="hero-eyebrow">
                <i className="fas fa-circle" style={{ fontSize: '7px', color: '#4caf50' }}></i>
                Available for Opportunities &mdash; Lucknow, U.P.
              </div>

              <h1 className="hero-name mb-2">
                Vijay Kumar<br />
                <span className="hero-name-gold">Chaudhary</span>
              </h1>

              <div className="hero-typing-wrap">
                {typedText}
                <span className="typing-cursor"></span>
              </div>

              <p className="hero-desc">
                A passionate MERN Stack Developer from Lucknow with strong foundations built through
                JEE preparation, C programming, and hands-on project development. Currently interning at{' '}
                <strong style={{ color: 'var(--color-gold)' }}>Softpro India</strong> while pursuing BBA
                to combine technology with business thinking.
              </p>

              <div className="hero-cta-group">
                <Link to="/projects"  className="btn-luxury-gold"><i className="fas fa-code me-2"></i>View Projects</Link>
                <Link to="/contact"   className="btn-luxury-outline"><i className="fas fa-paper-plane me-2"></i>Contact Me</Link>
                <Link to="/resume"    className="btn-luxury-outline"><i className="fas fa-file-alt me-2"></i>View Resume</Link>
                <a
                  href="/assets/Resume - Vijay-2.pdf"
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
                  'Building SoftproInnovation platform',
                  'Deepening React & Node expertise',
                  // 'Learning Next.js & TypeScript',
                  'BBA — Business mindset development',
                  'Open to full-time / internship roles',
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
