// ENTRY POINT — the very first file that runs.
// It finds <div id="root"> in index.html and tells React to draw <App /> inside it.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
