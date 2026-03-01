// src/main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// ── External CSS (order matters) ──────────────────────────
import './styles/variables.css';
import './styles/layout.css';
import './styles/animations.css';
import './styles/components.css';
import './styles/pages.css';

import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
