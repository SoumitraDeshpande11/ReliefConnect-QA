import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ needs: 0, users: 0, donations: 0, alerts: 0 });
  const [pendingNeeds, setPendingNeeds] = useState([]);
  const [allNeeds, setAllNeeds] = useState([]);
  const [showAlertForm, setShowAlertForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [alertData, setAlertData] = useState({
    title: '',
    message: '',
    severity: 'medium'
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [needsRes, donationsRes, alertsRes] = await Promise.all([
        api.get('/needs'),
        api.get('/donations'),
        api.get('/alerts/all')
      ]);

      const needs = needsRes.data;
      setPendingNeeds(needs.filter(n => n.status === 'pending'));
      setAllNeeds(needs);

      setStats({
        needs: needs.length,
        users: 0,
        donations: donationsRes.data.length,
        alerts: alertsRes.data.length
      });
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveNeed = async (needId) => {
    try {
      await api.put(`/needs/${needId}`, { status: 'approved' });
      alert('Need approved successfully!');
      fetchData();
    } catch (error) {
      alert('Error approving need');
    }
  };

  const handleRejectNeed = async (needId) => {
    try {
      await api.put(`/needs/${needId}`, { status: 'rejected' });
      alert('Need rejected');
      fetchData();
    } catch (error) {
      alert('Error rejecting need');
    }
  };

  const handlePostAlert = async (e) => {
    e.preventDefault();
    try {
      await api.post('/alerts', alertData);
      alert('Alert posted successfully!');
      setShowAlertForm(false);
      setAlertData({ title: '', message: '', severity: 'medium' });
      fetchData();
    } catch (error) {
      alert('Error posting alert');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div>
      <h1>Admin Dashboard</h1>

      <div className="stats-container">
        <div className="stat-card" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
          <h3>{stats.needs}</h3>
          <p>Total Needs</p>
        </div>
        <div className="stat-card" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
          <h3>{stats.donations}</h3>
          <p>Total Donations</p>
        </div>
        <div className="stat-card" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
          <h3>{stats.alerts}</h3>
          <p>Active Alerts</p>
        </div>
        <div className="stat-card" style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }}>
          <h3>{pendingNeeds.length}</h3>
          <p>Pending Approvals</p>
        </div>
      </div>

      <div className="flex-between mb-20">
        <h2>Post Emergency Alert</h2>
        <button className="btn btn-danger" onClick={() => setShowAlertForm(!showAlertForm)}>
          {showAlertForm ? 'Cancel' : '🚨 Post Alert'}
        </button>
      </div>

      {showAlertForm && (
        <div className="card">
          <div className="card-header">Post New Alert</div>
          <div className="card-body">
            <form onSubmit={handlePostAlert}>
              <div className="form-group">
                <label>Alert Title</label>
                <input
                  type="text"
                  className="form-control"
                  value={alertData.title}
                  onChange={(e) => setAlertData({ ...alertData, title: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  className="form-control"
                  value={alertData.message}
                  onChange={(e) => setAlertData({ ...alertData, message: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Severity</label>
                <select
                  className="form-control"
                  value={alertData.severity}
                  onChange={(e) => setAlertData({ ...alertData, severity: e.target.value })}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>

              <button type="submit" className="btn btn-danger">
                Post Alert
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-header">Pending Needs Approval ({pendingNeeds.length})</div>
        <div className="card-body">
          {pendingNeeds.length === 0 ? (
            <p>No pending needs</p>
          ) : (
            <div className="grid">
              {pendingNeeds.map((need) => (
                <div key={need._id} className="card">
                  <h3>{need.title}</h3>
                  <p>{need.description}</p>
                  <p><strong>Type:</strong> {need.type}</p>
                  <p><strong>Quantity:</strong> {need.quantity}</p>
                  <p><strong>Posted by:</strong> {need.postedBy?.organizationName || need.postedBy?.name}</p>
                  <p><strong>Location:</strong> {need.location.address}</p>
                  <div className="flex-wrap">
                    <span className={`badge badge-${need.urgency}`}>{need.urgency}</span>
                    <button 
                      className="btn btn-success" 
                      onClick={() => handleApproveNeed(need._id)}
                    >
                      ✓ Approve
                    </button>
                    <button 
                      className="btn btn-danger" 
                      onClick={() => handleRejectNeed(need._id)}
                    >
                      ✗ Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
