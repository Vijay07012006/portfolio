// src/App.jsx
import { Routes, Route } from 'react-router-dom';

// Components
import Navbar          from './components/Navbar';
import Footer          from './components/Footer';
import ScrollToTop     from './components/ScrollToTop';
import BackToTopButton from './components/BackToTopButton';
import ScrollProgressBar from './components/ScrollProgressBar';

// Pages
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
  return (
    <>
      {/* Global UI */}
      <ScrollProgressBar />
      <ScrollToTop />
      <Navbar />

      {/* Page Content */}
      <main className="page-wrapper">
        <Routes>
          <Route path="/"              element={<Home />} />
          <Route path="/about"         element={<About />} />
          <Route path="/skills"        element={<Skills />} />
          <Route path="/projects"      element={<Projects />} />
          <Route path="/projects/:id"  element={<ProjectDetail />} />
          <Route path="/experience"    element={<Experience />} />
          <Route path="/resume"        element={<Resume />} />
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
