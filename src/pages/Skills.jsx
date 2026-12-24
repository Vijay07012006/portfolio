import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
const groups=[
 {title:'MERN specialization',skills:['MongoDB','Express.js','React.js','Node.js','REST APIs','Mongoose'],evidence:'/projects/workspace-hrms',label:'Workspace HRMS'},
 {title:'Modern frontend',skills:['Next.js','TypeScript','JavaScript','HTML5','CSS','Bootstrap','Tailwind CSS','Responsive design'],evidence:'/projects/logiforge',label:'LOGIFORGE'},
 {title:'Backend & data',skills:['PostgreSQL','SQL','Authentication','Authorization','API integration','Database modeling'],evidence:'/projects/slack-ai-agent',label:'Slack AI Agent'},
 {title:'AI workflow engineering',skills:['Slack API','AI integrations','Workflow orchestration','Reviewed evidence','Human approval foundations'],evidence:'/projects/slack-ai-agent',label:'Slack AI Agent'},
 {title:'Engineering tools & practice',skills:['Git','GitHub','Postman','CI/CD','Regression tests','Documentation','Application security'],evidence:'/projects/slack-ai-agent',label:'Engineering evidence'},
 {title:'Currently studying',skills:['Docker','AWS','DevOps','Kubernetes','Advanced system design','C and DSA'],label:'Learning in progress'}
];
export default function Skills(){return <section className="section-luxury"><div className="container"><SectionTitle level={1} eyebrow="Capabilities" heading="Technical skills" subtext="Core skills, demonstrated project experience and ongoing study. No invented proficiency percentages."/><div className="row g-4">{groups.map(g=><div className="col-md-6" key={g.title}><article className="skill-category-card h-100"><h2 className="h4 mb-3">{g.title}</h2><div>{g.skills.map(s=><span className="tech-badge" key={s}>{s}</span>)}</div>{g.evidence?<Link className="btn-luxury-outline mt-3" to={g.evidence}>Evidence: {g.label}</Link>:<p className="mt-3 text-secondary">{g.label} — not claimed as professional mastery.</p>}</article></div>)}</div></div></section>}
