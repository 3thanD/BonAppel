import { hydrateRoot, createRoot } from 'react-dom/client';
import { App } from './App.jsx';
import './styles.css';

// The production page arrives with its HTML already in place (see scripts/prerender.mjs).
const root = document.getElementById('root');
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
