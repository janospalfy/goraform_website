import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { normalizeLandingLanguage } from './lib/language';
import 'lenis/dist/lenis.css';
import './styles/global.css';

normalizeLandingLanguage();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
