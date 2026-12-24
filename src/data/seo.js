import {PROJECTS} from './projects.js';
export const SITE_ORIGIN='https://portfolio-seven-omega-mob61802x9.vercel.app';
const ogDefault='/assets/portfolio-og.png';
const pages={
 '/':['MERN Full-Stack Developer','Vijay Kumar Chaudhary — independent MERN full-stack developer building responsive web applications, secure APIs, PostgreSQL systems and AI workflow automation.'],
 '/about':['About Vijay Kumar','Meet Vijay Kumar Chaudhary, an independent MERN developer focused on practical software engineering, secure applications and continuous learning.'],
 '/skills':['Technical skills','Explore skills in React, JavaScript, Node.js, Express, MongoDB, TypeScript, Next.js and PostgreSQL.'],
 '/projects':['Software engineering projects','Explore verified projects, real screenshots, case studies and learning work: Slack AI Agent, LOGIFORGE, Workspace HRMS and EnterpriseOS.'],
 '/experience':['Experience and learning timeline','Explore completed MERN internship, independent development and education milestones.'],
 '/resume':['Developer résumé','Review and download Vijay Kumar Chaudhary’s MERN full-stack developer résumé.'],
 '/github':['GitHub portfolio','Browse Vijay Kumar’s public GitHub repositories and actual repository activity.'],
 '/contact':['Contact Vijay Kumar','Contact Vijay Kumar Chaudhary for full-time developer roles, freelance work and engineering collaboration.'],
 '/services':['Developer services','Explore web application development, backend APIs, databases, AI workflows and software testing services.'],
 '/docs':['Portfolio engineering','Read the portfolio architecture, verification and security documentation.'],
};
export const SEO_PATHS=[...Object.keys(pages),...PROJECTS.map(p=>`/projects/${p.id}`)];
export function pageMetadata(pathname){
 const path=pathname.length>1?pathname.replace(/\/+$/,''):pathname;
 let entry=pages[path],image=ogDefault;
 if(!entry&&path.startsWith('/projects/')){
 const project=PROJECTS.find(p=>path===`/projects/${p.id}`);
 if(project){entry=[project.title,`${project.desc} ${project.status}.`];image=project.image||ogDefault;}
 }
 return {title:`${entry?.[0]||'Page not found'} | Vijay Kumar`,description:entry?.[1]||'The requested portfolio page was not found.',canonical:`${SITE_ORIGIN}${entry?path:'/'}`,image:`${SITE_ORIGIN}${image}`,indexable:!!entry};
}
