import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import App from './App.jsx';
import { CaseStudyPage } from './pages/CaseStudyPage.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          <Route path="*" element={<App />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  </React.StrictMode>
);
