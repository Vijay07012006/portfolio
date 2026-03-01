// src/hooks/useTyping.js
// Typing animation hook with delete and retype effect

import { useState, useEffect } from 'react';

/**
 * @param {string[]} texts - Array of strings to cycle through
 * @param {number}   typeSpeed  - ms per character when typing
 * @param {number}   deleteSpeed - ms per character when deleting
 * @param {number}   pauseMs    - ms to pause after fully typed
 */
export function useTyping(texts, typeSpeed = 80, deleteSpeed = 45, pauseMs = 1800) {
  const [display, setDisplay]   = useState('');
  const [textIdx, setTextIdx]   = useState(0);
  const [charIdx, setCharIdx]   = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [paused, setPaused]     = useState(false);

  useEffect(() => {
    if (paused) {
      const t = setTimeout(() => { setPaused(false); setDeleting(true); }, pauseMs);
      return () => clearTimeout(t);
    }

    const current = texts[textIdx];

    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, charIdx + 1);
        setDisplay(next);
        if (charIdx + 1 === current.length) {
          setPaused(true);
        } else {
          setCharIdx((c) => c + 1);
        }
      } else {
        const next = current.slice(0, charIdx - 1);
        setDisplay(next);
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setTextIdx((i) => (i + 1) % texts.length);
          setCharIdx(0);
        } else {
          setCharIdx((c) => c - 1);
        }
      }
    }, deleting ? deleteSpeed : typeSpeed);

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, paused, textIdx, texts, typeSpeed, deleteSpeed, pauseMs]);

  return display;
}
