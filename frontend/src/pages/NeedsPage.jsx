import React, { useState, useEffect } from 'react';
import api from '../services/api';

const NeedsPage = () => {
  const [needs, setNeeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ type: 'all', urgency: 'all' });

  useEffect(() => {
    fetchNeeds();
  }, []);

  const fetchNeeds = async () => {
    try {
      const { data } = await api.get('/needs');
      setNeeds(data);
    } catch (error) {
      console.error('Error fetching needs:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredNeeds = needs.filter(need => {
    const typeMatch = filter.type === 'all' || need.type === filter.type;
    const urgencyMatch = filter.urgency === 'all' || need.urgency === filter.urgency;
    return typeMatch && urgencyMatch;
  });

  if (loading) return <div className="loading">Loading needs...</div>;

  return (
    <div className="container">
      <h1>All Relief Needs</h1>

      <div className="card">
        <div className="card-body">
          <div className="flex-wrap">
            <div className="form-group" style={{ marginBottom: 0, marginRight: '20px' }}>
              <label>Filter by Type:</label>
              <select 
                className="form-control" 
                value={filter.type} 
                onChange={(e) => setFilter({ ...filter, type: e.target.value })}
              >
                <option value="all">All Types</option>
                <option value="food">Food</option>
                <option value="medicine">Medicine</option>
                <option value="shelter">Shelter</option>
                <option value="clothing">Clothing</option>
                <option value="volunteers">Volunteers</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Filter by Urgency:</label>
              <select 
                className="form-control" 
                value={filter.urgency} 
                onChange={(e) => setFilter({ ...filter, urgency: e.target.value })}
              >
                <option value="all">All Urgency Levels</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {filteredNeeds.length === 0 ? (
        <div className="card">
          <div className="card-body text-center">
            <p>No needs found matching your filters</p>
          </div>
        </div>
      ) : (
        <div className="grid">
          {filteredNeeds.map((need) => (
            <div key={need._id} className="card">
              <div className="card-header">{need.title}</div>
              <div className="card-body">
                <p>{need.description}</p>
                <p><strong>Type:</strong> {need.type}</p>
                <p><strong>Quantity Needed:</strong> {need.quantity}</p>
                <p><strong>Location:</strong> {need.location.address}</p>
                <p><strong>Posted by:</strong> {need.postedBy?.organizationName || need.postedBy?.name}</p>
                {need.postedBy?.phone && (
                  <p><strong>Contact:</strong> {need.postedBy.phone}</p>
                )}
                <div className="flex-wrap">
                  <span className={`badge badge-${need.urgency}`}>{need.urgency}</span>
                  <span className={`badge badge-${need.status}`}>{need.status}</span>
                </div>
                <p style={{ fontSize: '12px', color: '#999', marginTop: '10px' }}>
                  Posted on {new Date(need.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NeedsPage;
