const repo = 'https://github.com/Vijay07012006/';
export const FEATURED = [
 {
   id:'slack-ai-agent', title:'Slack AI Agent', category:'ai', status:'Live owner pilot · public demo', featured:true,
   desc:'Security-first Slack operations copilot and workspace-scoped workflow studio.',
   tech:['Node.js','PostgreSQL','Slack API','AI orchestration','CI/CD'],
   icon:'fa-robot', github:repo+'SLACK_AI_AGENT', demo:'https://slack-ai-operations-demo.onrender.com/',
   documentation:repo+'SLACK_AI_AGENT/blob/main/docs/project-report.md',
   image:'/assets/projects/slack-demo.jpg', imageAlt:'Public Slack AI Agent demo using fictional records',
   images:[{src:'/assets/projects/slack-demo.jpg',alt:'Interactive public demonstration using synthetic data',caption:'Public interactive demo — fictional records only; no provider calls.'},{src:'/assets/projects/slack-workflow.jpg',alt:'Cropped production workflow revision interface',caption:'Real production interface, cropped to exclude workspace information.'}],
   problem:'Team knowledge and operations need evidence, access control and human review rather than unchecked AI actions.',
   approach:'Slack and reviewed knowledge feed the scoped application. PostgreSQL row-level isolation, passkey sign-in and immutable workflow revisions separate access, evidence and proposals.',
   features:['Workspace-scoped Operations Studio and passkey authentication','Evidence-based knowledge assistance with fallback','Versioned workflow definitions and proposals','Tested foundations for approval-controlled execution; not activated for multi-user production automation'],
   challenges:'Tenant isolation, database connectivity, uncertain integration outcomes and safe retries.',
   learned:'Design authorization and failure handling as first-class architecture, then validate through regression and isolation tests.',
   evidence:'December 24, 2026 release: 444 regression tests, 60 tenant safety contracts and four passing CI checks; production readiness verified. This is test evidence, not a guarantee of security or AI accuracy.',
   timeline:'2026 · evolving independent project'
 },
 {
   id:'logiforge', title:'LOGIFORGE', category:'react', status:'Live public portfolio project', featured:true,
   desc:'Logistics website template catalog and responsive interactive preview studio.',
   tech:['Next.js','React','TypeScript','Vercel'],
   icon:'fa-cubes',github:repo+'LOGIFORGE',demo:'https://logiforge-hazel.vercel.app/',
   image:'/assets/projects/logiforge-home.jpg',imageAlt:'Actual LOGIFORGE landing page screenshot',
   images:[{src:'/assets/projects/logiforge-home.jpg',alt:'LOGIFORGE landing page',caption:'Actual live website captured December 2026.'},{src:'/assets/projects/logiforge-detail.jpg',alt:'LOGIFORGE desktop preview studio',caption:'Actual project interface; desktop template preview studio.'}],
   problem:'Logistics businesses need reusable industry-specific web templates and a way to evaluate responsive layouts.',
   approach:'A typed catalog and reusable preview controls share consistent template metadata and device previews.',
   features:['Interactive template catalog','Responsive desktop, tablet and mobile previews','Shareable preview settings','Clearly labeled simulated tracking content'],
   challenges:'Keeping template-specific styles isolated and maintaining consistent preview settings.',
   learned:'Typed contracts, component reuse and responsiveness matter when multiple layouts share one platform.',
   timeline:'2026 · self-directed project'
 },
 {
   id:'workspace-hrms', title:'Workspace HRMS', category:'react', status:'Private full-stack project',featured:true,
   desc:'HR management application with role-based access, email OTP workflows and real-time notifications.',
   tech:['React','Node.js','REST APIs','Authentication'],
   icon:'fa-users',problem:'Organizing employee information and different access levels in a single application.',
   approach:'A full-stack HR management workflow with role-based interfaces and notifications.',
   features:['Role-based access','Email verification workflow','Real-time notifications'],
   learned:'Access control and predictable user workflows are key to internal business software.',
   timeline:'2026 · private portfolio project',
   notice:'Source and live records are private. No private dashboard, repository or personal data is exposed.'
 },
 {
   id:'enterprise-os',title:'EnterpriseOS',category:'planning',status:'In development · architecture and foundations',featured:true,
   desc:'Multi-tenant enterprise management SaaS concept for small businesses.',
   tech:['Next.js','NestJS','PostgreSQL','Prisma','Security architecture'],
   icon:'fa-sitemap',problem:'SMBs need clear organization, employee, project and task boundaries.',
   approach:'Documented architecture with tenant isolation, roles, auditability, secure authentication and test-first delivery as design goals.',
   features:['Architecture and security governance documentation','Tenant and access-control design','Planned project, employee and analytics modules'],
   learned:'Define access boundaries and validation gates before implementation.',
   timeline:'2026 · active development',
   notice:'Work in progress. Planned capabilities are not presented as deployed. Repository remains private.'
 },
 {
   id:'beauty-parlour',title:'Beauty Parlour',category:'react',status:'Portfolio project · source available',
   desc:'Cosmetic e-commerce web application project.',
   tech:['TypeScript','Web application'],icon:'fa-store',github:repo+'Beauty-Parl-',
   notice:'Source available for review; no live commerce capability is claimed here.',
   timeline:'2026 · portfolio project'
 }
];
