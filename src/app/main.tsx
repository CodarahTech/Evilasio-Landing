import '../styles/style.css';
import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { fallbackToStaticMotion } from '../lib/motion';

function mount(): void {
  if (typeof document === 'undefined') return;
  const root = document.getElementById('root');
  if (!root) {
    throw new Error('Elemento #root ausente.');
  }

  try {
    hydrateRoot(
      root,
      <StrictMode>
        <App />
      </StrictMode>,
      {
        onUncaughtError: () => {
          fallbackToStaticMotion();
        },
        onRecoverableError: () => {},
      },
    );
  } catch {
    fallbackToStaticMotion();
  }
}

mount();
