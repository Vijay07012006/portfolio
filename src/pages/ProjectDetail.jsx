import { useParams, Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';
export default function ProjectDetail(){
 const {id}=useParams();const p=PROJECTS.find(x=>x.id===id);
 if(!p) return <section className="section-luxury"><div className="container"><h1>Project not found</h1><Link to="/projects" className="btn-luxury-outline">Back to projects</Link></div></section>;
 return <section className="section-luxury"><div className="container">
 <Link to="/projects" className="btn-luxury-outline mb-4">← Back to projects</Link>
 <div className="row g-4"><div className="col-lg-8">
 <span className="section-eyebrow">{p.status}</span><h1>{p.title}</h1><p className="about-intro-text">{p.desc}</p>
 {p.timeline && <p className="text-secondary">{p.timeline}</p>}
 {p.images?.map(im=><figure key={im.src} className="case-image"><img src={im.src} alt={im.alt} width="1200" height="720" loading="lazy" decoding="async"/><figcaption>{im.caption}</figcaption></figure>)}
 {p.problem && <section className="doc-section"><h2 className="doc-title">Problem</h2><p>{p.problem}</p></section>}
 {p.approach && <section className="doc-section"><h2 className="doc-title">Architecture & approach</h2><p>{p.approach}</p></section>}
 {p.features?.length>0&&<section className="doc-section"><h2 className="doc-title">Key capabilities</h2><ul>{p.features.map(f=><li key={f}>{f}</li>)}</ul></section>}
 {p.challenges&&<section className="doc-section"><h2 className="doc-title">Challenges</h2><p>{p.challenges}</p></section>}
 {p.learned&&<section className="doc-section"><h2 className="doc-title">What I learned</h2><p>{p.learned}</p></section>}
 {p.evidence&&<section className="doc-section"><h2 className="doc-title">Verification evidence</h2><p>{p.evidence}</p></section>}
 {p.notice&&<p className="glass-card-static p-3">{p.notice}</p>}
 {p.status==='Learning archive'&&<p className="glass-card-static p-3">Early learning project. Additional case-study details are not yet documented.</p>}
 </div><aside className="col-lg-4"><div className="glass-card-static p-4 case-aside"><h2 className="section-eyebrow">Technology stack</h2>{p.tech.map(t=><span className="tech-badge" key={t}>{t}</span>)}<div className="d-grid gap-3 mt-4">
 {p.demo&&<a className="btn-luxury-gold" href={p.demo} target="_blank" rel="noopener noreferrer">Open public demo</a>}
 {p.github&&<a className="btn-luxury-outline" href={p.github} target="_blank" rel="noopener noreferrer">View source</a>}
 {p.documentation&&<a className="btn-luxury-outline" href={p.documentation} target="_blank" rel="noopener noreferrer">Engineering report</a>}
 {!p.github&&!p.demo&&<small>Public source or demo not available for this project.</small>}
 </div></div></aside></div></div></section>;
}
