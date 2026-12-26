import '@fontsource-variable/gabarito';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource/kalam/latin-700.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
