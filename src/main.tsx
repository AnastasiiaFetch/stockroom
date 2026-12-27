import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { Stockroom } from './Stockroom';
import '../styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Stockroom />
  </StrictMode>,
);
