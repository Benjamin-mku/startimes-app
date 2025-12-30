import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register'; // <--- New Import
import AdminDashboard from './pages/AdminDashboard';
import StaffDashboard from './pages/StaffDashboard';
import ClientDashboard from './pages/ClientDashboard';
import LandingPage from './pages/LandingPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> {/* <--- New Route */}
        <Route path="/admin/*" element={<AdminDashboard />} />
        <Route path="/staff/*" element={<StaffDashboard />} />
        <Route path="/client/*" element={<ClientDashboard />} />
      </Routes>
    </Router>
  );
}
export default App;