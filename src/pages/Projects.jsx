import { useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import ProjectCard from '../components/ProjectCard';
import { PROJECTS, CATEGORIES } from '../data/projects';
const matches = (p, key) => key === 'all' || (key === 'featured' ? p.featured : key === 'archive' ? p.status === 'Learning archive' : p.category === key);
export default function Projects() {
 const [active,setActive] = useState('featured'); const [query,setQuery] = useState('');
 const shown = PROJECTS.filter(p=>matches(p,active)&&`${p.title} ${p.desc} ${p.tech.join(' ')}`.toLowerCase().includes(query.trim().toLowerCase()));
 return <section className="section-luxury"><div className="container">
 <SectionTitle level={1} eyebrow="Portfolio" heading="Selected engineering work" subtext="Explore independent projects, current development and the complete learning archive. Each project is labeled by its actual status."/>
 <label className="form-label-luxury" htmlFor="project-search">Search projects</label>
 <input id="project-search" className="form-control form-control-luxury mb-4" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. PostgreSQL or React"/>
 <div className="filter-tabs" aria-label="Project categories">{CATEGORIES.map(c=><button type="button" key={c.id} className={`filter-tab ${active===c.id?'active':''}`} aria-pressed={active===c.id} onClick={()=>setActive(c.id)}>{c.label} <span className="project-count-badge">{PROJECTS.filter(p=>matches(p,c.id)).length}</span></button>)}</div>
 <p className="text-secondary" role="status">{shown.length} projects shown</p>
 <div className="row g-4">{shown.map(p=><div key={p.id} className={active==='featured'?'col-md-6':'col-md-6 col-xl-4'}><ProjectCard project={p}/></div>)}</div>
 {!shown.length && <p className="glass-card-static p-4">No projects match. Try another search or category.</p>}
 </div></section>;
}
