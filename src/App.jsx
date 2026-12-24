// src/App.jsx
import { Routes, Route, useLocation } from 'react-router-dom';

// Components
import Navbar          from './components/Navbar';
import Footer          from './components/Footer';
import ScrollToTop     from './components/ScrollToTop';
import BackToTopButton from './components/BackToTopButton';
import ScrollProgressBar from './components/ScrollProgressBar';

// Pages
import { useEffect, lazy, Suspense } from 'react';
import {pageMetadata,SITE_ORIGIN} from './data/seo.js';
import {Analytics} from '@vercel/analytics/react';
import {filterAnalyticsEvent} from './data/analytics.js';
const Services=lazy(()=>import('./pages/Services'));
import Home          from './pages/Home';
const About=lazy(()=>import('./pages/About'));
const Skills=lazy(()=>import('./pages/Skills'));
const Projects=lazy(()=>import('./pages/Projects'));
const ProjectDetail=lazy(()=>import('./pages/ProjectDetail'));
const Experience=lazy(()=>import('./pages/Experience'));
const Resume=lazy(()=>import('./pages/Resume'));
const GitHub=lazy(()=>import('./pages/GitHub'));
const Contact=lazy(()=>import('./pages/Contact'));
const Docs=lazy(()=>import('./pages/Docs'));
const NotFound=lazy(()=>import('./pages/NotFound'));

export default function App() {
  const {pathname}=useLocation();
  useEffect(()=>{const meta=pageMetadata(pathname);document.title=meta.title;
    const set=(selector,value,attr='content')=>document.querySelector(selector)?.setAttribute(attr,value);
    set('meta[name="description"]',meta.description);set('meta[property="og:title"]',meta.title);
    set('meta[property="og:description"]',meta.description);set('meta[property="og:image"]',meta.image);
    set('meta[property="og:url"]',meta.canonical);set('link[rel="canonical"]',meta.canonical,'href');
    set('meta[name="robots"]',meta.indexable?'index,follow':'noindex,follow');
  },[pathname]);
  return (
    <>
      {/* Global UI */}
      <ScrollProgressBar />
      <ScrollToTop />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Navbar />

      {/* Page Content */}
      <main id="main-content" tabIndex={-1} className="page-wrapper">
        <Suspense fallback={<p className="container py-5" role="status">Loading page…</p>}><Routes>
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
        </Routes></Suspense>
      </main>

      <Footer />
      <BackToTopButton />
      {window.location.origin===SITE_ORIGIN && <Analytics beforeSend={filterAnalyticsEvent} mode="production" debug={false}/> }
    </>
  );
}
