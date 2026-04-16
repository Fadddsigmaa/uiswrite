import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import History from './pages/History';
import Login from './pages/Login';
import Register from './pages/Register'; // Import halaman Register
import HistoryDetail from './pages/HistoryDetail';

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

  // Helper untuk memproteksi rute
  const PrivateRoute = ({ children }) => {
    if (loading) return null; // Tunggu pengecekan token selesai
    return isAuthenticated ? children : <Navigate to="/login" />;
  };

  return (
    <Router>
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
                  <li className="nav-item">
                    <a className="nav-link btn btn-outline-info btn-sm ms-lg-2 px-3" href="http://localhost:8000/admin" target="_blank" rel="noreferrer">
                      Admin Panel
                    </a>
                  </li>
                  <li className="nav-item ms-lg-3">
                    <div className="d-flex align-items-center">
                      <span className="text-light small me-2 d-none d-lg-inline">Hai, {user?.name}</span>
                      <button onClick={handleLogout} className="btn btn-danger btn-sm">Logout</button>
                    </div>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/login">Login</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="btn btn-info btn-sm px-4 ms-lg-2" to="/register">Daftar</Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>

      <main className="py-4 bg-light" style={{ minHeight: '90vh' }}>
        <Routes>
          {/* Rute Publik */}
          <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" />} />
          <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/" />} />

          {/* Rute Terproteksi */}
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

          {/* Fallback: Jika rute tidak ditemukan, lempar ke beranda */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      <footer className="text-center text-muted py-4 bg-white border-top">
        <small>&copy; 2026 UISWrite - Scientific Text Processor</small>
      </footer>
    </Router>
  );
}

export default App;
