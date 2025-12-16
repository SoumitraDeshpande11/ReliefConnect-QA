import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="landing-page">
      <div className="landing-hero">
        <div className="landing-container">
          <h1 className="landing-title">🆘 ReliefConnect</h1>
          <p className="landing-subtitle">
            Disaster Relief Coordination Platform
          </p>
          <p className="landing-description">
            Connecting volunteers, NGOs, donors, and communities during disaster relief operations. 
            Coordinate supplies, volunteers, and information in real-time.
          </p>
          
          <div className="landing-buttons">
            <Link to="/login" className="btn btn-primary btn-large">
              Login
            </Link>
            <Link to="/register" className="btn btn-secondary btn-large">
              Get Started
            </Link>
          </div>
        </div>
      </div>

      <div className="landing-features">
        <div className="landing-container">
          <h2>How ReliefConnect Helps</h2>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>For Volunteers</h3>
              <p>Register your skills, update availability, and find relief opportunities in affected areas</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🏢</div>
              <h3>For NGOs</h3>
              <p>Post relief needs (food, medicine, shelter) with locations and track their status</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">💝</div>
              <h3>For Donors</h3>
              <p>Browse urgent needs and contribute funds or items directly to relief efforts</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🗺️</div>
              <h3>Interactive Map</h3>
              <p>Real-time visualization of affected areas, relief camps, and resource distribution</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🚨</div>
              <h3>Emergency Alerts</h3>
              <p>Instant notifications about critical updates, evacuations, and safety information</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Quick Coordination</h3>
              <p>Admin verification, logistics management, and efficient resource allocation</p>
            </div>
          </div>
        </div>
      </div>

      <div className="landing-cta">
        <div className="landing-container">
          <h2>Ready to Make a Difference?</h2>
          <p>Join thousands of volunteers, NGOs, and donors coordinating disaster relief</p>
          <Link to="/register" className="btn btn-primary btn-large">
            Create Account Now
          </Link>
        </div>
      </div>

      <footer className="landing-footer">
        <div className="landing-container">
          <p>&copy; 2025 ReliefConnect. Disaster Relief Coordination Platform.</p>
          <p>Built for coordinating volunteers, NGOs, and donors during emergencies.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
