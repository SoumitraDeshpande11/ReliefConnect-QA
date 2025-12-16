import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const VolunteerDashboard = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [needs, setNeeds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [profileRes, needsRes] = await Promise.all([
        api.get('/users/me'),
        api.get('/needs?type=volunteers')
      ]);
      setProfile(profileRes.data);
      setNeeds(needsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateAvailability = async (status) => {
    try {
      await api.put('/users/me', { availability: status });
      setProfile({ ...profile, availability: status });
      alert('Availability updated successfully!');
    } catch (error) {
      alert('Error updating availability');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div>
      <h1>Volunteer Dashboard</h1>

      <div className="card">
        <div className="card-header">Your Profile</div>
        <div className="card-body">
          <p><strong>Name:</strong> {profile?.name}</p>
          <p><strong>Email:</strong> {profile?.email}</p>
          <p><strong>Phone:</strong> {profile?.phone || 'Not provided'}</p>
          <p><strong>Skills:</strong> {profile?.skills?.join(', ') || 'None'}</p>
          <p>
            <strong>Availability:</strong> 
            <span className={`badge badge-${profile?.availability === 'available' ? 'approved' : 'pending'}`}>
              {profile?.availability}
            </span>
          </p>

          <div className="mt-20 flex-wrap">
            <button 
              className="btn btn-success" 
              onClick={() => updateAvailability('available')}
            >
              Mark Available
            </button>
            <button 
              className="btn btn-warning" 
              onClick={() => updateAvailability('busy')}
            >
              Mark Busy
            </button>
            <button 
              className="btn btn-danger" 
              onClick={() => updateAvailability('unavailable')}
            >
              Mark Unavailable
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">Needs Requesting Volunteers</div>
        <div className="card-body">
          {needs.length === 0 ? (
            <p>No volunteer requests at the moment</p>
          ) : (
            <div className="grid">
              {needs.map((need) => (
                <div key={need._id} className="card">
                  <h3>{need.title}</h3>
                  <p>{need.description}</p>
                  <p><strong>Quantity Needed:</strong> {need.quantity}</p>
                  <p><strong>Location:</strong> {need.location.address}</p>
                  <span className={`badge badge-${need.urgency}`}>{need.urgency}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VolunteerDashboard;
