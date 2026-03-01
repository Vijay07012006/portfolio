// src/components/SkillBar.jsx

/**
 * @param {string} name - Skill name
 * @param {number} pct  - Percentage 0–100
 * @param {boolean} animate - Whether to animate the fill
 */
export default function SkillBar({ name, pct, animate = true }) {
  return (
    <div className="skill-item">
      <div className="skill-meta">
        <span className="skill-name">{name}</span>
        <span className="skill-pct">{pct}%</span>
      </div>
      <div className="skill-track">
        <div
          className="skill-fill"
          style={{ width: animate ? `${pct}%` : '0%' }}
        ></div>
      </div>
    </div>
  );
}
