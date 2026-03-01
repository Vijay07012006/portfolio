// src/components/TimelineItem.jsx

/**
 * @param {string} date     - Date badge text
 * @param {string} title    - Timeline title
 * @param {string} body     - Description
 * @param {boolean} highlight - Gold accent style
 */
export default function TimelineItem({ date, title, body, highlight = false }) {
  return (
    <div className="timeline-item reveal">
      <div className="timeline-dot" style={highlight ? { borderColor: 'var(--color-orange)', boxShadow: '0 0 12px rgba(230,126,34,0.4)' } : {}}></div>
      <span className="timeline-date-badge" style={highlight ? { background: 'rgba(230,126,34,0.1)', color: 'var(--color-orange)', borderColor: 'rgba(230,126,34,0.25)' } : {}}>{date}</span>
      <div className="timeline-title">{title}</div>
      <p className="timeline-body">{body}</p>
    </div>
  );
}
