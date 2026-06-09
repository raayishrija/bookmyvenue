import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Browse from './pages/Browse';
import HallDetail from './pages/HallDetail';
import Auth from './pages/Auth';
import MyBookings from './pages/MyBookings';
import OwnerDashboard from './pages/OwnerDashboard';

export default function App() {
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem('user');
    return u ? JSON.parse(u) : null;
  });

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/hall/:id" element={<HallDetail user={user} />} />
        <Route path="/auth" element={user ? <Navigate to="/" /> : <Auth onLogin={handleLogin} />} />
        <Route path="/my-bookings" element={user ? <MyBookings /> : <Navigate to="/auth" />} />
        <Route path="/owner" element={user?.role === 'OWNER' ? <OwnerDashboard user={user} /> : <Navigate to="/auth" />} />
      </Routes>
    </BrowserRouter>
  );
}
