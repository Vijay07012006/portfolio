// src/pages/Skills.jsx
import { useState, useEffect, useRef } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionTitle from '../components/SectionTitle';
import SkillBar from '../components/SkillBar';
import { SKILL_CATEGORIES, CURRENTLY_LEARNING } from '../data/skills';

export default function Skills() {
  const [animated, setAnimated] = useState(false);
  const sectionRef = useRef(null);
  useScrollReveal();

  /* Trigger skill bar animation when section is visible */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section-luxury" ref={sectionRef}>
      <div className="container">
        <SectionTitle
          eyebrow="Capabilities"
          heading="Technical Skills"
          subtext="Honest self-assessment as a dedicated fresher. Every percentage reflects real hands-on project experience."
        />

        <div className="row g-4 mb-5">
          {SKILL_CATEGORIES.map((cat) => (
            <div className="col-lg-6" key={cat.id}>
              <div className="skill-category-card reveal">
                <div className="skill-cat-title">
                  <i className={`fas ${cat.icon} me-2`}></i>
                  {cat.title}
                </div>
                {cat.skills.map((skill) => (
                  <SkillBar key={skill.name} name={skill.name} pct={skill.pct} animate={animated} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Currently Learning */}
        <div className="row">
          <div className="col-lg-8">
            <div className="currently-learning-box reveal">
              <div style={{ color: 'var(--color-orange)', fontSize: '0.72rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '1rem' }}>
                <i className="fas fa-rocket me-2"></i>Currently Exploring
              </div>
              <div className="d-flex flex-wrap gap-2">
                {CURRENTLY_LEARNING.map((item) => (
                  <span
                    key={item}
                    style={{
                      background: 'rgba(230,126,34,0.1)',
                      border: '1px solid rgba(230,126,34,0.25)',
                      color: 'var(--color-orange)',
                      fontSize: '0.8rem',
                      padding: '6px 14px',
                      borderRadius: '2px',
                      letterSpacing: '1px',
                    }}
                  >{item}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="glass-card-static p-4 reveal" style={{ borderColor: 'rgba(212,175,55,0.2)' }}>
              <div className="section-eyebrow">Learning Approach</div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.8' }}>
                I believe in mastering fundamentals before frameworks. Every skill shown here is backed by
                real projects — not just tutorial completions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
