import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Pricing from './pages/Pricing';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        {/* Denne linjen sier: Når adressen er "/", vis innholdet fra Home.tsx */}
        <Route path="/" element={<Home />} />
        
        {/* Denne linjen sier: Når adressen er "/pricing", vis Pricing.tsx */}
        <Route path="/pricing" element={<Pricing />} />
        
        {/* Denne linjen sier: Når adressen er "/dashboard", vis Dashboard.tsx */}
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;