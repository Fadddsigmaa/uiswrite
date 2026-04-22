import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import History from './pages/History';
import Login from './pages/Login';
import Register from './pages/Register';
import HistoryDetail from './pages/HistoryDetail';
import AdminPanel from './pages/AdminPanel';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Cek status login saat aplikasi pertama kali dimuat
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (token && userData) {
      setIsAuthenticated(true);
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    if (window.confirm("Apakah Anda yakin ingin keluar?")) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setIsAuthenticated(false);
      setUser(null);
      window.location.href = '/login';
    }
  };

  // Helper untuk memproteksi rute (Login required)
  const PrivateRoute = ({ children }) => {
    if (loading) return null;
    return isAuthenticated ? children : <Navigate to="/login" />;
  };

  // Helper khusus Admin (Role admin required)
  const AdminRoute = ({ children }) => {
    if (loading) return null;
    const userData = JSON.parse(localStorage.getItem('user'));
    return isAuthenticated && userData?.role === 'admin' ? children : <Navigate to="/" />;
  };

  return (
    <Router>
      {/* --- NAVBAR --- */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
        <div className="container">
          <Link className="navbar-brand fw-bold text-info" to="/">UISWrite</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center">
              {isAuthenticated ? (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/">Beranda</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/history">Riwayat</Link>
                  </li>

                  {/* HANYA MUNCUL JIKA USER ADALAH ADMIN - DESAIN TOMBOL SUDAH DIPERBAIKI */}
                  {user?.role === 'admin' && (
                    <li className="nav-item d-flex align-items-center">
                      <Link className="btn btn-warning btn-sm ms-lg-3 px-3 fw-bold text-dark rounded-pill" to="/admin">
                        Admin Panel
                      </Link>
                    </li>
                  )}

                  <li className="nav-item ms-lg-3">
                    <div className="d-flex align-items-center">
                      <span className="text-light small me-3 d-none d-lg-inline">Hai, {user?.name}</span>
                      <button onClick={handleLogout} className="btn btn-danger btn-sm rounded-pill px-3">Logout</button>
                    </div>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/login">Login</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="btn btn-info btn-sm px-4 ms-lg-2 rounded-pill" to="/register">Daftar</Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <main className="py-4 bg-light" style={{ minHeight: '90vh' }}>
        <Routes>
          {/* Rute Publik */}
          <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" />} />
          <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/" />} />

          {/* Rute Terproteksi (User Biasa & Admin) */}
          <Route path="/" element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          } />

          <Route path="/history" element={
            <PrivateRoute>
              <History />
            </PrivateRoute>
          } />

          <Route path="/history/:id" element={
            <PrivateRoute>
              <HistoryDetail />
            </PrivateRoute>
          } />

          {/* Rute Khusus Admin (Hanya Role Admin) */}
          <Route path="/admin" element={
            <AdminRoute>
              <AdminPanel />
            </AdminRoute>
          } />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      {/* --- FOOTER --- */}
      <footer className="text-center text-muted py-4 bg-white border-top">
        <small>&copy; 2026 UISWrite - Scientific Text Processor</small>
      </footer>
    </Router>
  );
}

export default App;
