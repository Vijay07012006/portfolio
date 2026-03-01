// src/hooks/useScrollReveal.js
// Intersection Observer hook for scroll-triggered animations

import { useEffect } from 'react';

/**
 * Adds 'visible' class to elements with reveal classes when they enter viewport.
 * Call this hook in any page/component that has reveal elements.
 */
export function useScrollReveal() {
  useEffect(() => {
    const selectors = '.reveal, .reveal-left, .reveal-right, .reveal-scale';
    const elements = document.querySelectorAll(selectors);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  });
}
