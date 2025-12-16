import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const NGODashboard = () => {
  const [myNeeds, setMyNeeds] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'food',
    quantity: '',
    urgency: 'medium',
    location: {
      address: '',
      lat: '',
      lng: ''
    }
  });

  useEffect(() => {
    fetchMyNeeds();
  }, []);

  const fetchMyNeeds = async () => {
    try {
      const { data } = await api.get('/needs/my/posts');
      setMyNeeds(data);
    } catch (error) {
      console.error('Error fetching needs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/needs', {
        ...formData,
        location: {
          address: formData.location.address,
          lat: parseFloat(formData.location.lat),
          lng: parseFloat(formData.location.lng)
        }
      });
      alert('Need posted successfully! Waiting for admin approval.');
      setShowForm(false);
      setFormData({
        title: '',
        description: '',
        type: 'food',
        quantity: '',
        urgency: 'medium',
        location: { address: '', lat: '', lng: '' }
      });
      fetchMyNeeds();
    } catch (error) {
      alert('Error posting need');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('location.')) {
      const field = name.split('.')[1];
      setFormData({
        ...formData,
        location: { ...formData.location, [field]: value }
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div>
      <div className="flex-between mb-20">
        <h1>NGO Dashboard</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Post New Need'}
        </button>
      </div>

      {showForm && (
        <div className="card">
          <div className="card-header">Post New Need</div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  name="title"
                  className="form-control"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  className="form-control"
                  value={formData.description}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Type</label>
                <select
                  name="type"
                  className="form-control"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="food">Food</option>
                  <option value="medicine">Medicine</option>
                  <option value="shelter">Shelter</option>
                  <option value="clothing">Clothing</option>
                  <option value="volunteers">Volunteers</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Quantity</label>
                <input
                  type="text"
                  name="quantity"
                  className="form-control"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="e.g., 500 packets, 100 units"
                  required
                />
              </div>

              <div className="form-group">
                <label>Urgency</label>
                <select
                  name="urgency"
                  className="form-control"
                  value={formData.urgency}
                  onChange={handleChange}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>

              <div className="form-group">
                <label>Location Address</label>
                <input
                  type="text"
                  name="location.address"
                  className="form-control"
                  value={formData.location.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Latitude</label>
                <input
                  type="number"
                  step="any"
                  name="location.lat"
                  className="form-control"
                  value={formData.location.lat}
                  onChange={handleChange}
                  placeholder="e.g., 19.0760"
                  required
                />
              </div>

              <div className="form-group">
                <label>Longitude</label>
                <input
                  type="number"
                  step="any"
                  name="location.lng"
                  className="form-control"
                  value={formData.location.lng}
                  onChange={handleChange}
                  placeholder="e.g., 72.8777"
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Post Need
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-header">My Posted Needs</div>
        <div className="card-body">
          {myNeeds.length === 0 ? (
            <p>You haven't posted any needs yet</p>
          ) : (
            <div className="grid">
              {myNeeds.map((need) => (
                <div key={need._id} className="card">
                  <h3>{need.title}</h3>
                  <p>{need.description}</p>
                  <p><strong>Type:</strong> {need.type}</p>
                  <p><strong>Quantity:</strong> {need.quantity}</p>
                  <p><strong>Location:</strong> {need.location.address}</p>
                  <div className="flex-wrap">
                    <span className={`badge badge-${need.urgency}`}>{need.urgency}</span>
                    <span className={`badge badge-${need.status}`}>{need.status}</span>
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

export default NGODashboard;
