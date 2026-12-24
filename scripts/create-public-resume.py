from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet,ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer,HRFlowable
from pathlib import Path
out=Path(__file__).resolve().parent.parent/'public/assets/Vijay_Kumar_Developer_Resume.pdf'
styles=getSampleStyleSheet()
styles.add(ParagraphStyle(name='Name',fontName='Helvetica-Bold',fontSize=23,leading=27,textColor=colors.HexColor('#18263B'),spaceAfter=5))
styles.add(ParagraphStyle(name='Sub',fontName='Helvetica',fontSize=10.5,leading=14,textColor=colors.HexColor('#37506A'),spaceAfter=4))
styles.add(ParagraphStyle(name='Section',fontName='Helvetica-Bold',fontSize=10.5,leading=14,textColor=colors.HexColor('#18263B'),spaceBefore=12,spaceAfter=4))
styles.add(ParagraphStyle(name='Entry',fontName='Helvetica-Bold',fontSize=10,leading=13,textColor=colors.HexColor('#18263B'),spaceAfter=3))
styles.add(ParagraphStyle(name='Body2',fontName='Helvetica',fontSize=9.7,leading=13,textColor=colors.HexColor('#222222'),spaceAfter=5))
story=[]
def add(x,style='Body2'):story.append(Paragraph(x,styles[style]))
def section(x):add(x,'Section');story.append(HRFlowable(width='100%',thickness=.5,color=colors.HexColor('#CAD1DA'),spaceAfter=5))
add('Vijay Kumar Chaudhary','Name')
add('MERN Full-Stack Developer | React, Node.js, TypeScript &amp; PostgreSQL','Sub')
add('Uttar Pradesh, India | <link href="mailto:vkc80905@gmail.com" color="#275480">vkc80905@gmail.com</link> | Open to relocation, remote, hybrid and on-site','Sub')
add('<link href="https://github.com/Vijay07012006" color="#275480">GitHub</link>  |  <link href="https://www.linkedin.com/in/vijay-kumar-6b9827311/" color="#275480">LinkedIn</link>  |  <link href="https://portfolio-seven-omega-mob61802x9.vercel.app/" color="#275480">Portfolio</link>','Sub')
section('PROFILE')
add('Independent full-stack developer with completed six-month MERN training, focused on responsive applications, REST APIs, secure access and AI-assisted workflow integrations. Pursuing BBA at IGNOU.')
section('TECHNICAL SKILLS')
add('<b>Frontend:</b> React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, Bootstrap<br/><b>Backend and data:</b> Node.js, Express.js, REST APIs, MongoDB, Mongoose, PostgreSQL, SQL<br/><b>Engineering:</b> Git, GitHub, Postman, CI/CD, regression testing, Slack API, AI orchestration')
section('EXPERIENCE')
add('Independent Full-Stack Developer | Self-employed | Mar 2026 - Present','Entry')
add('Build interfaces, database-backed APIs and integrations; practice debugging, testing, technical documentation and deployment. Independent portfolio work listed below.')
add('MERN Full-Stack Development Intern | Softpro India | Six months, completed 2026','Entry')
add('Structured training and practical projects across React interfaces, Express APIs, MongoDB CRUD, Git workflows and authentication.')
section('SELECTED PROJECTS')
add('Slack AI Agent | Node.js, PostgreSQL, Slack API','Entry')
add('Security-first Slack operations copilot: scoped data, passkey authentication, workflow proposals, reviewed evidence and tested approval foundations. <link href="https://slack-ai-operations-demo.onrender.com/" color="#275480">Public demo (fictional data)</link> | <link href="https://github.com/Vijay07012006/SLACK_AI_AGENT" color="#275480">Source</link>.')
add('LOGIFORGE | Next.js, React, TypeScript','Entry')
add('Logistics template catalog, live responsive previews, shareable settings and simulated workflow examples. <link href="https://logiforge-hazel.vercel.app/" color="#275480">Live demo</link> | <link href="https://github.com/Vijay07012006/LOGIFORGE" color="#275480">Source</link>.')
add('Workspace HRMS | Full-stack application (private)','Entry')
add('HR operations application with role-based access, email verification and real-time notifications.')
section('EDUCATION AND TRAINING')
add('BBA | Indira Gandhi National Open University | Jan 2026 - Present (pursuing)<br/>MERN stack training | Softpro India | Completed 2026<br/>MongoDB Certificate of Completion | Unstop | Dec 2026')
SimpleDocTemplate(str(out),pagesize=A4,leftMargin=36,rightMargin=36,topMargin=29,bottomMargin=30,title='Vijay Kumar Chaudhary - Developer Resume',author='Vijay Kumar Chaudhary').build(story)
