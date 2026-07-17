import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MissionProvider } from './context/MissionContext';
import { Layout } from './components/layout/Layout';
import { LandingPage } from './pages/LandingPage';
import { Marketplace } from './pages/Marketplace';
import { MissionDashboard } from './pages/MissionDashboard';

function App() {
  return (
    <MissionProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<LandingPage />} />
            <Route path="missions" element={<Marketplace />} />
            <Route path="missions/:id" element={<MissionDashboard />} />
          </Route>
        </Routes>
      </Router>
    </MissionProvider>
  );
}

export default App;
