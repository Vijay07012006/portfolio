// // src/pages/Projects.jsx
// import { useState } from 'react';
// import { useScrollReveal } from '../hooks/useScrollReveal';
// import SectionTitle from '../components/SectionTitle';
// import ProjectCard from '../components/ProjectCard';
// import { PROJECTS, CATEGORIES } from '../data/projects';

// export default function Projects() {
//   const [activeFilter, setActiveFilter] = useState('all');
//   useScrollReveal();

//   const filtered = activeFilter === 'all'
//     ? PROJECTS
//     : PROJECTS.filter((p) => p.category === activeFilter);

//   return (
//     <section className="section-luxury">
//       <div className="container">
//         <SectionTitle
//           eyebrow="Portfolio"
//           heading="Projects"
//           subtext="A collection of real projects built from scratch — each one representing growth, problem-solving, and dedication."
//         />

//         {/* Filter Tabs */}
//         <div className="filter-tabs">
//           {CATEGORIES.map((cat) => (
//             <button
//               key={cat.id}
//               className={`filter-tab ${activeFilter === cat.id ? 'active' : ''}`}
//               onClick={() => setActiveFilter(cat.id)}
//             >
//               {cat.label}
//               <span
//                 style={{
//                   marginLeft: '8px',
//                   fontSize: '0.65rem',
//                   color: 'var(--color-gold)',
//                   background: 'rgba(212,175,55,0.1)',
//                   padding: '1px 7px',
//                   borderRadius: '10px',
//                 }}
//               >
//                 {cat.id === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat.id).length}
//               </span>
//             </button>
//           ))}
//         </div>

//         {/* Grid */}
//         <div className="row g-4">
//           {filtered.map((project) => (
//             <div className="col-md-6 col-lg-4" key={project.id}>
//               <ProjectCard project={project} />
//             </div>
//           ))}
//         </div>

//         {filtered.length === 0 && (
//           <div className="text-center py-5" style={{ color: 'var(--text-muted)' }}>
//             <i className="fas fa-folder-open fa-3x mb-3" style={{ color: 'var(--color-gold-border)' }}></i>
//             <p>No projects found in this category.</p>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }


// src/pages/Projects.jsx
import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionTitle from '../components/SectionTitle';
import ProjectCard from '../components/ProjectCard';
import { PROJECTS, CATEGORIES } from '../data/projects';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  useScrollReveal();

  const filtered =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section className="section-luxury">
      <div className="container">
        <SectionTitle
          eyebrow="Portfolio"
          heading="Projects"
          subtext={`Total ${PROJECTS.length}+ Projects built during my learning journey — from C logic building to full MERN stack applications.`}
        />

        {/* Filter Tabs */}
        <div className="filter-tabs">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`filter-tab ${
                activeFilter === cat.id ? 'active' : ''
              }`}
              onClick={() => setActiveFilter(cat.id)}
            >
              {cat.label}
              <span className="project-count-badge">
                {cat.id === 'all'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat.id).length}
              </span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="row g-4">
          {filtered.map((project) => (
            <div className="col-md-6 col-lg-4" key={project.id}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-5">
            <p>No projects found.</p>
          </div>
        )}
      </div>
    </section>
  );
}