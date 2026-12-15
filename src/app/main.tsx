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

  const staticFallbackHtml = root.innerHTML;
  const restoreStaticContent = () => {
    fallbackToStaticMotion();
    if (!root.querySelector('main') && staticFallbackHtml) {
      root.innerHTML = staticFallbackHtml;
    }
  };

  try {
    hydrateRoot(
      root,
      <StrictMode>
        <App />
      </StrictMode>,
      {
        onUncaughtError: (error, errorInfo) => {
          console.error('[hydrateRoot:uncaught]', error, errorInfo);
          restoreStaticContent();
        },
        onRecoverableError: (error, errorInfo) => {
          console.error('[hydrateRoot:recoverable]', error, errorInfo);
        },
      },
    );
  } catch (error) {
    console.error('[hydrateRoot:sync]', error);
    restoreStaticContent();
  }
}

mount();
