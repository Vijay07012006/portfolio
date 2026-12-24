import { Link } from 'react-router-dom';
export default function ProjectCard({project}) {
 return <article className="project-card h-100">
   <div className="project-thumb">
     {project.image ? <img loading="lazy" decoding="async" src={project.image} alt={project.imageAlt} width="1200" height="720" /> : <i aria-hidden="true" className={`fas ${project.icon} project-thumb-icon`}/>}
     <span className="project-category-badge badge-react">{project.category === 'ai' ? 'AI automation' : project.category === 'planning' ? 'In development' : project.category === 'react' ? 'Web application' : 'Practice'}</span>
   </div>
   <div className="project-body">
     <span className="project-state">{project.status}</span>
     <h3 className="project-title">{project.title}</h3><p className="project-desc">{project.desc}</p>
     <div>{project.tech.map(t => <span key={t} className="tech-badge">{t}</span>)}</div>
     <div className="project-actions">
       <Link to={`/projects/${project.id}`} className="project-btn project-btn-demo">Case study <span aria-hidden="true">→</span></Link>
       {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-btn project-btn-github">Live demo</a>}
       {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-btn project-btn-github">Source</a>}
     </div>
   </div>
 </article>;
}
