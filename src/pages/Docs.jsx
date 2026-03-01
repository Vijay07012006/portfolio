// src/pages/Docs.jsx
import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionTitle from '../components/SectionTitle';

const DOCS = [
  {
    id: 'vite',
    title: 'Vite Setup',
    icon: 'fa-bolt',
    content: `Vite is used as the build tool because it offers extremely fast Hot Module Replacement (HMR), near-instant dev server startup, and optimized production builds using Rollup.`,
    code: `# Step 1: Create Vite React project
npm create vite@latest vkc-portfolio -- --template react

# Step 2: Enter project and install
cd vkc-portfolio
npm install

# Step 3: Start dev server
npm run dev`,
  },
  {
    id: 'bootstrap',
    title: 'Bootstrap Installation',
    icon: 'fa-bootstrap',
    content: `Bootstrap 5 is used for the responsive grid system, utility classes, navbar collapse, and base component styles. It significantly speeds up layout development.`,
    code: `# Install Bootstrap 5
npm install bootstrap

# In index.html — CDN approach (used in this project)
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.2/css/bootstrap.min.css" />
<script src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.2/js/bootstrap.bundle.min.js"></script>`,
  },
  {
    id: 'router',
    title: 'React Router Setup',
    icon: 'fa-route',
    content: `React Router DOM v6 enables SPA-style client-side routing. All pages are rendered without full page refreshes, giving a smooth navigation experience.`,
    code: `# Install React Router DOM
npm install react-router-dom

# In main.jsx
import { BrowserRouter } from 'react-router-dom'
root.render(<BrowserRouter><App /></BrowserRouter>)

# In App.jsx — Route definitions
<Routes>
  <Route path="/"           element={<Home />} />
  <Route path="/about"      element={<About />} />
  <Route path="/projects"   element={<Projects />} />
  <Route path="/projects/:id" element={<ProjectDetail />} />
</Routes>`,
  },
  {
    id: 'axios',
    title: 'Axios Usage',
    icon: 'fa-cloud-arrow-down',
    content: `Axios is used to fetch live data from the GitHub API. It provides cleaner syntax than fetch(), automatic JSON parsing, better error handling, and interceptor support.`,
    code: `# Install Axios
npm install axios

# Usage in GitHub.jsx
import axios from 'axios'

const [profRes, repoRes] = await Promise.all([
  axios.get('https://api.github.com/users/Vijay07012006'),
  axios.get('https://api.github.com/users/Vijay07012006/repos?per_page=12')
])

setProfile(profRes.data)
setRepos(repoRes.data)`,
  },
  {
    id: 'structure',
    title: 'Folder Structure',
    icon: 'fa-folder-tree',
    content: `The project follows a clean modular structure. Components are separated by responsibility, styles are in dedicated external CSS files, and data is centralized.`,
    code: `src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProjectCard.jsx
│   ├── SkillBar.jsx
│   ├── TimelineItem.jsx
│   ├── ContactForm.jsx
│   ├── SectionTitle.jsx
│   ├── ScrollToTop.jsx
│   └── BackToTopButton.jsx
├── pages/               # Route-level page components
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Experience.jsx
│   ├── Resume.jsx
│   ├── GitHub.jsx
│   ├── Contact.jsx
│   └── Docs.jsx
├── styles/              # External CSS only
│   ├── variables.css
│   ├── layout.css
│   ├── components.css
│   ├── animations.css
│   └── pages.css
├── data/                # Centralized data files
│   ├── projects.js
│   ├── skills.js
│   └── timeline.js
├── hooks/               # Custom React hooks
│   ├── useTyping.js
│   ├── useScrollReveal.js
│   └── useScrollProgress.js
├── App.jsx
└── main.jsx`,
  },
  {
    id: 'performance',
    title: 'Performance Optimization',
    icon: 'fa-gauge-high',
    content: `Multiple techniques are used to achieve 90+ Lighthouse score: code splitting via React.lazy, lazy loading images, CSS-only animations (no heavy JS), minimal dependencies, and Vite's optimized build output.`,
    code: `# Lazy loading with React.lazy
import { lazy, Suspense } from 'react'
const GitHub = lazy(() => import('./pages/GitHub'))

# In Routes
<Suspense fallback={<div>Loading...</div>}>
  <Route path="/github" element={<GitHub />} />
</Suspense>

# Vite build with optimization
npm run build
# Output: dist/ folder with minified assets
# Chunks are automatically split for optimal loading`,
  },
  {
    id: 'deployment',
    title: 'Deployment (Vercel / Netlify)',
    icon: 'fa-cloud-upload-alt',
    content: `The project is production-ready and can be deployed to Vercel or Netlify with zero configuration. Both platforms automatically detect Vite projects.`,
    code: `# Vercel Deployment
npm install -g vercel
npm run build
vercel --prod

# Netlify Deployment
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist

# IMPORTANT: Add _redirects file for SPA routing
# Create: public/_redirects
/* /index.html 200

# Or netlify.toml
[build]
  publish = "dist"
  command = "npm run build"`,
  },
];

export default function Docs() {
  const [active, setActive] = useState('vite');
  const current = DOCS.find((d) => d.id === active) || DOCS[0];
  useScrollReveal();

  return (
    <section className="section-luxury">
      <div className="container">
        <SectionTitle
          eyebrow="Documentation"
          heading="Technical Documentation"
          subtext="Project setup, architecture decisions, and deployment guide."
        />

        <div className="row g-4">
          {/* Sidebar */}
          <div className="col-lg-3">
            <div className="docs-sidebar">
              <div className="glass-card-static p-3">
                <div className="section-eyebrow mb-3 px-2">Contents</div>
                {DOCS.map((doc) => (
                  <button
                    key={doc.id}
                    className={`docs-nav-item ${active === doc.id ? 'active' : ''}`}
                    onClick={() => setActive(doc.id)}
                  >
                    <i className={`fas ${doc.icon} me-2`} style={{ width: '16px' }}></i>
                    {doc.title}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="col-lg-9">
            <div className="glass-card-static p-5 reveal">
              <div className="d-flex align-items-center gap-3 mb-4">
                <div style={{ width: '44px', height: '44px', background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.25)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <i className={`fas ${current.icon}`} style={{ color: 'var(--color-gold)' }}></i>
                </div>
                <h3 style={{ margin: 0, fontSize: '1.4rem' }}>{current.title}</h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.85', marginBottom: '1.5rem', fontSize: '0.93rem' }}>
                {current.content}
              </p>
              <div className="doc-title">Code Example</div>
              <div className="code-block" style={{ whiteSpace: 'pre', overflowX: 'auto' }}>
                {current.code}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
