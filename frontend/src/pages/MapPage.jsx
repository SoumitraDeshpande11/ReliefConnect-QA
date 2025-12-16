import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import api from '../services/api';
import 'leaflet/dist/leaflet.css';
import './MapPage.css';

// Fix for default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const MapPage = () => {
  const [needs, setNeeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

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

  const filteredNeeds = needs.filter(need => 
    filter === 'all' || need.type === filter
  );

  const getMarkerColor = (urgency) => {
    switch (urgency) {
      case 'critical': return 'red';
      case 'high': return 'orange';
      case 'medium': return 'yellow';
      case 'low': return 'green';
      default: return 'blue';
    }
  };

  if (loading) return <div className="loading">Loading map...</div>;

  return (
    <div className="container">
      <h1>Relief Map - Disaster Affected Areas</h1>

      <div className="map-controls">
        <label>Filter by Type:</label>
        <select 
          className="form-control" 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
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

      <div className="map-container">
        <MapContainer 
          center={[20.5937, 78.9629]} 
          zoom={5} 
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {filteredNeeds.map((need) => (
            <Marker 
              key={need._id} 
              position={[need.location.lat, need.location.lng]}
            >
              <Popup>
                <div className="map-popup">
                  <h3>{need.title}</h3>
                  <p><strong>Type:</strong> {need.type}</p>
                  <p><strong>Quantity:</strong> {need.quantity}</p>
                  <p><strong>Location:</strong> {need.location.address}</p>
                  <p><strong>Posted by:</strong> {need.postedBy?.organizationName || need.postedBy?.name}</p>
                  <span className={`badge badge-${need.urgency}`}>{need.urgency}</span>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <div className="map-legend">
        <h3>Legend</h3>
        <div className="legend-item">
          <span className="badge badge-critical">Critical</span> - Immediate action required
        </div>
        <div className="legend-item">
          <span className="badge badge-high">High</span> - Urgent need
        </div>
        <div className="legend-item">
          <span className="badge badge-medium">Medium</span> - Important
        </div>
        <div className="legend-item">
          <span className="badge badge-low">Low</span> - Standard priority
        </div>
      </div>
    </div>
  );
};

export default MapPage;
