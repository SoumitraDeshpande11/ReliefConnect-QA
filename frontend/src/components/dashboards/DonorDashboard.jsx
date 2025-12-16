import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const DonorDashboard = () => {
  const [needs, setNeeds] = useState([]);
  const [myDonations, setMyDonations] = useState([]);
  const [selectedNeed, setSelectedNeed] = useState(null);
  const [loading, setLoading] = useState(true);
  const [donationData, setDonationData] = useState({
    donationType: 'money',
    amount: '',
    itemType: '',
    quantity: '',
    message: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [needsRes, donationsRes] = await Promise.all([
        api.get('/needs'),
        api.get('/donations/my')
      ]);
      setNeeds(needsRes.data);
      setMyDonations(donationsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDonate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/donations', {
        need: selectedNeed._id,
        ...donationData
      });
      alert('Donation pledged successfully! Thank you for your support!');
      setSelectedNeed(null);
      setDonationData({
        donationType: 'money',
        amount: '',
        itemType: '',
        quantity: '',
        message: ''
      });
      fetchData();
    } catch (error) {
      alert('Error creating donation');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div>
      <h1>Donor Dashboard</h1>

      <div className="card">
        <div className="card-header">My Donations ({myDonations.length})</div>
        <div className="card-body">
          {myDonations.length === 0 ? (
            <p>You haven't made any donations yet</p>
          ) : (
            <div className="grid">
              {myDonations.map((donation) => (
                <div key={donation._id} className="card">
                  <h3>{donation.need?.title}</h3>
                  <p><strong>Type:</strong> {donation.donationType}</p>
                  {donation.donationType === 'money' && (
                    <p><strong>Amount:</strong> ₹{donation.amount}</p>
                  )}
                  {donation.donationType === 'item' && (
                    <>
                      <p><strong>Item:</strong> {donation.itemType}</p>
                      <p><strong>Quantity:</strong> {donation.quantity}</p>
                    </>
                  )}
                  <p><strong>Status:</strong> <span className={`badge badge-${donation.status === 'pledged' ? 'pending' : 'approved'}`}>{donation.status}</span></p>
                  <p><small>Donated on {new Date(donation.donatedAt).toLocaleDateString()}</small></p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedNeed && (
        <div className="card">
          <div className="card-header">Donate to: {selectedNeed.title}</div>
          <div className="card-body">
            <form onSubmit={handleDonate}>
              <div className="form-group">
                <label>Donation Type</label>
                <select
                  className="form-control"
                  value={donationData.donationType}
                  onChange={(e) => setDonationData({ ...donationData, donationType: e.target.value })}
                >
                  <option value="money">Money</option>
                  <option value="item">Item</option>
                </select>
              </div>

              {donationData.donationType === 'money' && (
                <div className="form-group">
                  <label>Amount (₹)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={donationData.amount}
                    onChange={(e) => setDonationData({ ...donationData, amount: e.target.value })}
                    required
                    min="1"
                  />
                </div>
              )}

              {donationData.donationType === 'item' && (
                <>
                  <div className="form-group">
                    <label>Item Type</label>
                    <input
                      type="text"
                      className="form-control"
                      value={donationData.itemType}
                      onChange={(e) => setDonationData({ ...donationData, itemType: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Quantity</label>
                    <input
                      type="text"
                      className="form-control"
                      value={donationData.quantity}
                      onChange={(e) => setDonationData({ ...donationData, quantity: e.target.value })}
                      required
                    />
                  </div>
                </>
              )}

              <div className="form-group">
                <label>Message (Optional)</label>
                <textarea
                  className="form-control"
                  value={donationData.message}
                  onChange={(e) => setDonationData({ ...donationData, message: e.target.value })}
                />
              </div>

              <div className="flex-wrap">
                <button type="submit" className="btn btn-success">
                  Donate Now
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={() => setSelectedNeed(null)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-header">Available Needs - Help Now!</div>
        <div className="card-body">
          {needs.length === 0 ? (
            <p>No needs available at the moment</p>
          ) : (
            <div className="grid">
              {needs.map((need) => (
                <div key={need._id} className="card">
                  <h3>{need.title}</h3>
                  <p>{need.description}</p>
                  <p><strong>Type:</strong> {need.type}</p>
                  <p><strong>Quantity Needed:</strong> {need.quantity}</p>
                  <p><strong>Location:</strong> {need.location.address}</p>
                  <div className="flex-wrap">
                    <span className={`badge badge-${need.urgency}`}>{need.urgency}</span>
                    <button 
                      className="btn btn-primary" 
                      onClick={() => setSelectedNeed(need)}
                    >
                      💝 Donate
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

export default DonorDashboard;
