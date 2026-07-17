import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { MissionProvider } from './context/MissionContext';
import { Layout } from './components/layout/Layout';
import { LandingPage } from './pages/LandingPage';
import { MissionLibrary } from './pages/MissionLibrary';
import { MissionGenerator } from './pages/MissionGenerator';
import { MissionDashboard } from './pages/MissionDashboard';

function App() {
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
