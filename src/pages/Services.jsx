import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
const offerings=[
 ['Web development','Responsive React and Next.js interfaces, landing pages and business websites.','/projects/logiforge'],
 ['Custom MERN applications','MVPs, dashboards, CRUD applications, API integration and authentication.','/projects/workspace-hrms'],
 ['Backend and database work','Node.js and Express APIs, PostgreSQL or MongoDB data models, fixes and integrations.','/projects/slack-ai-agent'],
 ['AI workflow integration','Scoped AI-assisted workflows, evidence-based views and human-reviewable proposals.','/projects/slack-ai-agent'],
 ['Testing and maintenance','Debugging, regression tests, GitHub workflows, documentation and deployment support.','/projects/slack-ai-agent']
];
export default function Services(){return <section className="section-luxury"><div className="container"><SectionTitle level={1} eyebrow="Work with me" heading="Development services" subtext="For startups, founders and small businesses. Scoped work, clear communication and honest expectations."/><div className="row g-4">{offerings.map(([title,body,evidence])=><div className="col-md-6" key={title}><article className="glass-card-static p-4 h-100"><h2 className="h4">{title}</h2><p>{body}</p><Link to={evidence} className="btn-luxury-outline">See related work</Link></article></div>)}</div><article className="glass-card-static p-4 mt-5"><h2 className="h3">Let's discuss the scope</h2><p>Share your objective, constraints, expected deliverables and timeline. Pricing depends on the scope; no upfront promises before requirements are understood.</p><Link to="/contact" className="btn-luxury-gold">Start a conversation</Link></article></div></section>}
