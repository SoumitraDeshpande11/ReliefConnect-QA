import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import AlertBanner from '../components/AlertBanner';
import VolunteerDashboard from '../components/dashboards/VolunteerDashboard';
import NGODashboard from '../components/dashboards/NGODashboard';
import AdminDashboard from '../components/dashboards/AdminDashboard';
import DonorDashboard from '../components/dashboards/DonorDashboard';

const Dashboard = () => {
  const { user } = useAuth();
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      const { data } = await api.get('/alerts');
      setAlerts(data);
    } catch (error) {
      console.error('Error fetching alerts:', error);
    }
  };

  const renderDashboard = () => {
    switch (user.role) {
      case 'volunteer':
        return <VolunteerDashboard />;
      case 'ngo':
        return <NGODashboard />;
      case 'admin':
        return <AdminDashboard />;
      case 'donor':
        return <DonorDashboard />;
      default:
        return <div>Unknown role</div>;
    }
  };

  return (
    <div className="container">
      {alerts.length > 0 && <AlertBanner alerts={alerts} />}
      {renderDashboard()}
    </div>
  );
};

export default Dashboard;
