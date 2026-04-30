import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Music, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar glass">
      <div className="container navbar-content">
        <Link to="/" className="brand">
          <Music className="brand-icon" size={28} />
          <span className="brand-text">Channou</span>
        </Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          {user ? (
            <>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
              <button onClick={handleLogout} className="nav-link" style={{display: 'flex', alignItems: 'center', gap: '0.25rem'}}>
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="nav-link" style={{display: 'flex', alignItems: 'center', gap: '0.25rem'}}>
              <User size={16} /> Login
            </Link>
          )}
          <Link to="/create" className="btn btn-primary">Create Song</Link>
        </div>
      </div>
    </nav>
  );
}
