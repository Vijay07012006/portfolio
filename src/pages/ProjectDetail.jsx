// // src/pages/ProjectDetail.jsx
// import { useParams, Link } from 'react-router-dom';
// import { useScrollReveal } from '../hooks/useScrollReveal';
// import { PROJECTS } from '../data/projects';

// export default function ProjectDetail() {
//   const { id } = useParams();
//   const project = PROJECTS.find((p) => p.id === id);
//   useScrollReveal();

//   if (!project) {
//     return (
//       <section className="section-luxury">
//         <div className="container text-center">
//           <div className="not-found-number">404</div>
//           <p style={{ color: 'var(--text-secondary)' }}>Project not found.</p>
//           <Link to="/projects" className="btn-luxury-outline mt-3">← Back to Projects</Link>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section className="section-luxury">
//       <div className="container">
//         {/* Back */}
//         <Link to="/projects" className="hover-underline mb-4 d-inline-flex align-items-center gap-2" style={{ color: 'var(--text-muted)', fontSize: '0.82rem', letterSpacing: '1px' }}>
//           <i className="fas fa-arrow-left"></i> Back to Projects
//         </Link>

//         <div className="row g-5">
//           {/* Main */}
//           <div className="col-lg-8">
//             {/* Thumb */}
//             <div className="reveal" style={{
//               height: '280px',
//               background: 'linear-gradient(135deg, var(--color-maroon), #1a0506)',
//               borderRadius: '6px',
//               display: 'flex', alignItems: 'center', justifyContent: 'center',
//               marginBottom: '2rem',
//               border: 'var(--border-gold)',
//             }}>
//               <i className={`fas ${project.icon}`} style={{ fontSize: '5rem', color: 'rgba(212,175,55,0.3)' }}></i>
//             </div>

//             {/* Title */}
//             <div className="reveal">
//               <span className="section-eyebrow">{project.category.toUpperCase()} PROJECT</span>
//               <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', marginBottom: '0.8rem' }}>{project.title}</h1>
//               <p style={{ color: 'var(--text-secondary)', lineHeight: '1.85', marginBottom: '1.5rem' }}>{project.longDesc || project.desc}</p>
//             </div>

//             {/* Features */}
//             <div className="doc-section reveal">
//               <div className="doc-title"><i className="fas fa-list-check me-2"></i>Key Features</div>
//               {project.features?.map((f) => (
//                 <div key={f} className="d-flex gap-3 align-items-start mb-2">
//                   <i className="fas fa-check" style={{ color: 'var(--color-gold)', marginTop: '3px', fontSize: '0.75rem', flexShrink: 0 }}></i>
//                   <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{f}</span>
//                 </div>
//               ))}
//             </div>

//             {/* Challenges */}
//             <div className="doc-section reveal">
//               <div className="doc-title"><i className="fas fa-puzzle-piece me-2"></i>Challenges Faced</div>
//               <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.8' }}>{project.challenges}</p>
//             </div>

//             {/* Learned */}
//             <div className="doc-section reveal">
//               <div className="doc-title"><i className="fas fa-graduation-cap me-2"></i>What I Learned</div>
//               <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.8' }}>{project.learned}</p>
//             </div>

//             {/* Installation */}
//             {project.installation && (
//               <div className="doc-section reveal">
//                 <div className="doc-title"><i className="fas fa-terminal me-2"></i>Installation Steps</div>
//                 {project.installation.map((step, i) => (
//                   <div key={i} className="code-block mb-2">
//                     <span className="comment"># Step {i + 1}</span><br />
//                     {step}
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Sidebar */}
//           <div className="col-lg-4">
//             <div className="glass-card-static p-4 reveal" style={{ position: 'sticky', top: '100px' }}>
//               <div className="section-eyebrow mb-3">Tech Stack</div>
//               <div className="mb-4">
//                 {project.tech.map((t) => (
//                   <span key={t} className="tech-badge">{t}</span>
//                 ))}
//               </div>

//               <div className="section-eyebrow mb-2">Category</div>
//               <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem', textTransform: 'capitalize' }}>{project.category} Project</p>

//               <div className="d-grid gap-3">
//                 <a href={project.github} target="_blank" rel="noreferrer" className="btn-luxury-outline" style={{ justifyContent: 'center' }}>
//                   <i className="fab fa-github me-2"></i>View on GitHub
//                 </a>
//                 {project.demo && (
//                   <a href={project.demo} target="_blank" rel="noreferrer" className="btn-luxury-gold" style={{ justifyContent: 'center' }}>
//                     <i className="fas fa-external-link-alt me-2"></i>Live Demo
//                   </a>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



// src/pages/ProjectDetail.jsx
import { useParams, Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { PROJECTS } from '../data/projects';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = PROJECTS.find((p) => p.id === id);
  useScrollReveal();

  if (!project) {
    return (
      <section className="section-luxury">
        <div className="container text-center">
          <h2>Project Not Found</h2>
          <Link to="/projects" className="btn-luxury-outline mt-3">
            ← Back to Projects
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section-luxury">
      <div className="container">
        <Link to="/projects" className="mb-4 d-inline-block">
          ← Back to Projects
        </Link>

        <h1>{project.title}</h1>
        <p>{project.longDesc || project.desc}</p>

        <h4>Tech Stack</h4>
        {project.tech.map((t) => (
          <span key={t} className="tech-badge">
            {t}
          </span>
        ))}

        <h4 className="mt-4">Features</h4>
        {project.features?.map((f) => (
          <p key={f}>• {f}</p>
        ))}

        <h4 className="mt-4">Challenges</h4>
        <p>{project.challenges}</p>

        <h4 className="mt-4">What I Learned</h4>
        <p>{project.learned}</p>

        <div className="mt-4">
          <a href={project.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}