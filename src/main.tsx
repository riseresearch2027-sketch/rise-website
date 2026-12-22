import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

// Auto-recover seamlessly if a visitor's cached tab requests a stale lazy-loaded chunk after a new deploy
window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  const key = 'rise-chunk-reload-ts';
  try {
    const last = Number(sessionStorage.getItem(key) || '0');
    if (Date.now() - last > 10_000) {
      sessionStorage.setItem(key, String(Date.now()));
      window.location.reload();
    }
  } catch {
    window.location.reload();
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
