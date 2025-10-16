// src/components/BillHistory.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
const API = process.env.REACT_APP_API || 'http://localhost:5000/api';

const BillHistory = ({ onView }) => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBills = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/bills`);
      setBills(res.data || []);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch bills');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBills(); }, []);

  return (
    <div className="card history-card">
      <h2>Bill History</h2>
      {loading ? <div>Loading...</div> : (
        <div className="history-list">
          {bills.length === 0 && <div>No bills yet.</div>}
          {bills.map(b => (
            <div key={b._id} className="history-row">
              <div>
                <div style={{ fontWeight: 600 }}>{b.invoiceNo}</div>
                <div style={{ color: '#666' }}>{new Date(b.createdAt).toLocaleString()}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 700 }}>{Number(b.grandTotal).toFixed(2)}</div>
                <div style={{ marginTop: 8 }}>
                  <button className="btn" onClick={() => onView(b)}>View</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <div style={{ marginTop: 12 }}>
        <button className="btn" onClick={fetchBills}>Refresh</button>
      </div>
    </div>
  );
};

export default BillHistory;
