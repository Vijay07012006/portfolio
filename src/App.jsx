// src/App.jsx
import { Routes, Route, useLocation } from 'react-router-dom';

// Components
import Navbar          from './components/Navbar';
import Footer          from './components/Footer';
import ScrollToTop     from './components/ScrollToTop';
import BackToTopButton from './components/BackToTopButton';
import ScrollProgressBar from './components/ScrollProgressBar';

// Pages
import { useEffect } from 'react';
import Services from './pages/Services';
import Home          from './pages/Home';
import About         from './pages/About';
import Skills        from './pages/Skills';
import Projects      from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Experience    from './pages/Experience';
import Resume        from './pages/Resume';
import GitHub        from './pages/GitHub';
import Contact       from './pages/Contact';
import Docs          from './pages/Docs';
import NotFound      from './pages/NotFound';

export default function App() {
  const {pathname}=useLocation();
  useEffect(()=>{const title=pathname==='/'?'MERN Full-Stack Developer':pathname.split('/').filter(Boolean).pop().replace(/-/g,' ');document.title=title.replace(/\b\w/g,c=>c.toUpperCase())+' | Vijay Kumar';},[pathname]);
  return (
    <>
      {/* Global UI */}
      <ScrollProgressBar />
      <ScrollToTop />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Navbar />

      {/* Page Content */}
      <main id="main-content" tabIndex={-1} className="page-wrapper">
        <Routes>
          <Route path="/"              element={<Home />} />
          <Route path="/about"         element={<About />} />
          <Route path="/skills"        element={<Skills />} />
          <Route path="/projects"      element={<Projects />} />
          <Route path="/projects/:id"  element={<ProjectDetail />} />
          <Route path="/experience"    element={<Experience />} />
          <Route path="/resume"        element={<Resume />} />
          <Route path="/services" element={<Services />} />
          <Route path="/github"        element={<GitHub />} />
          <Route path="/contact"       element={<Contact />} />
          <Route path="/docs"          element={<Docs />} />
          <Route path="*"              element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
      <BackToTopButton />
    </>
  );
}
