import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Home from './Home.tsx';
import './index.css';

// Block right-click "Save image as..." on every <img>.
document.addEventListener('contextmenu', (e) => {
  if ((e.target as HTMLElement)?.tagName === 'IMG') {
    e.preventDefault();
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Home />
  </StrictMode>
);
