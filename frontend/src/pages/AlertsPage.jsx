import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const AlertsPage = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      const endpoint = user.role === 'admin' ? '/alerts/all' : '/alerts';
      const { data } = await api.get(endpoint);
      setAlerts(data);
    } catch (error) {
      console.error('Error fetching alerts:', error);
    } finally {
      setLoading(false);
    }
  };

  const deactivateAlert = async (alertId) => {
    try {
      await api.put(`/alerts/${alertId}`, { active: false });
      alert('Alert deactivated');
      fetchAlerts();
    } catch (error) {
      alert('Error deactivating alert');
    }
  };

  if (loading) return <div className="loading">Loading alerts...</div>;

  return (
    <div className="container">
      <h1>🚨 Emergency Alerts & Updates</h1>

      {alerts.length === 0 ? (
        <div className="card">
          <div className="card-body text-center">
            <p>No active alerts at the moment</p>
          </div>
        </div>
      ) : (
        <div className="grid">
          {alerts.map((alert) => (
            <div key={alert._id} className={`card alert alert-${
              alert.severity === 'critical' ? 'error' : 
              alert.severity === 'high' ? 'warning' : 
              alert.severity === 'medium' ? 'warning' : 
              'info'
            }`}>
              <div className="card-header">
                {alert.title}
                <span className={`badge badge-${alert.severity}`} style={{ marginLeft: '10px' }}>
                  {alert.severity}
                </span>
                {!alert.active && (
                  <span className="badge" style={{ marginLeft: '10px', backgroundColor: '#999' }}>
                    Inactive
                  </span>
                )}
              </div>
              <div className="card-body">
                <p>{alert.message}</p>
                {alert.location && (
                  <p><strong>Location:</strong> {alert.location.address}</p>
                )}
                <p style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
                  Posted on {new Date(alert.createdAt).toLocaleDateString()} at {new Date(alert.createdAt).toLocaleTimeString()}
                </p>
                {user.role === 'admin' && alert.active && (
                  <button 
                    className="btn btn-danger" 
                    onClick={() => deactivateAlert(alert._id)}
                    style={{ marginTop: '10px' }}
                  >
                    Deactivate Alert
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AlertsPage;
