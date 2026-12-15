import '@fontsource-variable/instrument-sans';
import '@fontsource-variable/literata';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';

import { App } from './App';
import { PrivacyPolicy } from './PrivacyPolicy';
import './index.css';

createRoot(document.getElementById('app')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route
          path="/games/:game/privacy-policy/:version"
          element={<PrivacyPolicy />}
        />
        <Route path="*" element={<App />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
