import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MissionProvider } from './context/MissionContext';
import { Layout } from './components/layout/Layout';
import { LandingPage } from './pages/LandingPage';
import { MissionLibrary } from './pages/MissionLibrary';
import { MissionGenerator } from './pages/MissionGenerator';
import { MissionDashboard } from './pages/MissionDashboard';

function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <MissionProvider>
      <Router>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<LandingPage />} />
              <Route path="generate" element={<MissionGenerator />} />
              <Route path="missions" element={<MissionLibrary />} />
              <Route path="missions/:id" element={<MissionDashboard />} />
            </Route>
          </Routes>
        </AnimatePresence>
      </Router>
    </MissionProvider>
  );
}

export default App;
