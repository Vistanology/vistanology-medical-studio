import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/manrope';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import './styles.css';
import './studio.css';
import './commercial.css';
import App from './App';
import { getRouteRecovery } from './lib/routeRecovery';

const recovery = getRouteRecovery(window.location.href, import.meta.env.BASE_URL);
if (recovery) {
  window.history.replaceState(window.history.state, '', recovery.url);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
