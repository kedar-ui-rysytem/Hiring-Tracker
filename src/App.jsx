import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TeamDirectoryPage from './pages/TeamDirectoryPage';
import './styles/App.css';

export default function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <div className="app">
        <nav className="navbar">
          <div className="navbar-container">
            <Link to="/" className="navbar-logo">
              <i className="fas fa-sitemap"></i> Team Profile Showcase
            </Link>
            <ul className="nav-menu">
              <li className="nav-item">
                <Link to="/" className="nav-link">Home</Link>
              </li>
              <li className="nav-item">
                <Link to="/team-directory" className="nav-link">Team Directory</Link>
              </li>
            </ul>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/team-directory" element={<TeamDirectoryPage />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>&copy; 2024 Data Engineering & Analytics Excellence | RSI</p>
        </footer>
      </div>
    </Router>
  );
}
