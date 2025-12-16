import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🆘 ReliefConnect
        </Link>

        {isAuthenticated && (
          <div className="navbar-menu">
            <Link to="/dashboard" className="navbar-link">
              Dashboard
            </Link>
            <Link to="/map" className="navbar-link">
              Relief Map
            </Link>
            <Link to="/needs" className="navbar-link">
              All Needs
            </Link>
            <Link to="/alerts" className="navbar-link">
              Alerts
            </Link>
            <div className="navbar-user">
              <span className="user-info">
                {user?.name} ({user?.role})
              </span>
              <button onClick={logout} className="btn btn-danger">
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
