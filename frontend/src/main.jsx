// Mounts the ADDS React app, unless index.html found the browser too old (ERR-13).
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/app.css';

const root = document.getElementById('root');
if (!root.hasAttribute('data-unsupported')) {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
