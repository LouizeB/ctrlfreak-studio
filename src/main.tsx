import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import './page.css';
import { StudioPage } from './pages/Studio';

const root = document.getElementById('root');
if (!root) throw new Error('Elemento #root não encontrado em index.html');

createRoot(root).render(
  <StrictMode>
    <StudioPage />
  </StrictMode>,
);
