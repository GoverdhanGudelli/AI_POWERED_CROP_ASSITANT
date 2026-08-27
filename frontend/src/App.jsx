import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import NewFarm from './pages/NewFarm';
import GenerateAdvisory from './pages/GenerateAdvisory';
import AdvisoryDetail from './pages/AdvisoryDetail';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />
        
        <Route element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/farms/new" element={<NewFarm />} />
          <Route path="/advisory/generate" element={<GenerateAdvisory />} />
          <Route path="/advisory/:id" element={<AdvisoryDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
