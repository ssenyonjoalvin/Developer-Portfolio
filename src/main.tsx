import { MotionConfig } from 'framer-motion';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { ToastProvider } from './components/effects/ToastProvider';
import { LenisProvider } from './motion/LenisProvider';
import './styles/index.css';

// Base path comes from Vite (`/` on Vercel, `/<repo>/` on GitHub Pages).
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* reducedMotion="user": Framer Motion skips transform animations when the OS asks it to. */}
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={basename}>
        <LenisProvider>
          <ToastProvider>
            <App />
          </ToastProvider>
        </LenisProvider>
      </BrowserRouter>
    </MotionConfig>
  </StrictMode>,
);
