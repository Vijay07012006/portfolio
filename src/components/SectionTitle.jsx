// src/components/SectionTitle.jsx

/**
 * @param {string} eyebrow - Small caps label above the heading
 * @param {string} heading  - Main section heading
 * @param {string} subtext  - Optional paragraph below
 * @param {boolean} center  - Center-align
 */
export default function SectionTitle({ eyebrow, heading, subtext, center = false }) {
  const cls = center ? 'text-center' : '';
  return (
    <div className={`section-title-wrap mb-5 ${cls}`}>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-heading">{heading}</h2>
      <div className={`section-divider ${center ? 'section-divider-center' : ''}`}></div>
      {subtext && (
        <p className="mt-3" style={{ color: 'var(--text-secondary)', maxWidth: '580px', fontSize: '0.95rem', lineHeight: '1.8', marginLeft: center ? 'auto' : undefined, marginRight: center ? 'auto' : undefined }}>
          {subtext}
        </p>
      )}
    </div>
  );
}
