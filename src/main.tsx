import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { registerSW } from 'virtual:pwa-register';
import { LanguageProvider } from './context/LanguageContext';

// Register Service Worker for offline capability
registerSW({
  immediate: true,
  onNeedRefresh() {
    console.log('[JanConnect PWA] New version available.');
  },
  onOfflineReady() {
    console.log('[JanConnect PWA] App is cached and ready to work offline.');
  },
  onRegistered(r) {
    console.log('[JanConnect PWA] Service worker registered successfully:', r?.scope);
  },
  onRegisterError(error) {
    console.error('[JanConnect PWA] Service worker registration failed:', error);
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
);
