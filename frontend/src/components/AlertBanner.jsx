import React from 'react';
import './AlertBanner.css';

const AlertBanner = ({ alerts }) => {
  const getSeverityClass = (severity) => {
    switch (severity) {
      case 'critical':
        return 'alert-critical';
      case 'high':
        return 'alert-high';
      case 'medium':
        return 'alert-medium';
      case 'low':
        return 'alert-low';
      default:
        return 'alert-medium';
    }
  };

  return (
    <div className="alert-banner-container">
      {alerts.slice(0, 3).map((alert) => (
        <div key={alert._id} className={`alert-banner ${getSeverityClass(alert.severity)}`}>
          <div className="alert-banner-content">
            <strong>{alert.title}</strong>
            <p>{alert.message}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AlertBanner;
