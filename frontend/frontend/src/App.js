// src/App.js
import React, { useState, useRef, useEffect } from 'react';
import BillForm from './components/BillForm';
import BillPreview from './components/BillPreview';
import BillHistory from './components/BillHistory';
import './App.css';
import axios from 'axios';

const API = process.env.REACT_APP_API || 'http://localhost:5000/api';

function App() {
  const [mode, setMode] = useState('form'); // form | preview | history
  const [currentBill, setCurrentBill] = useState(null);
  const printRef = useRef();

  // when a bill is generated in BillForm: save to backend here
  const handleGenerate = async (billPayload) => {
    try {
      // save to backend
      const res = await axios.post(`${API}/bills`, billPayload);
      setCurrentBill(res.data);
      setMode('preview');
    } catch (err) {
      console.error('Save bill error', err);
      alert('Failed to save bill. See console.');
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🏨 Hotel Bill Generator</h1>
        <div className="nav">
          <button onClick={() => { setMode('form'); setCurrentBill(null); }}>New Bill</button>
          <button onClick={() => setMode('history')}>Bill History</button>
        </div>
      </header>

      <main className="app-main">
        {mode === 'form' && <BillForm onGenerate={handleGenerate} />}
        {mode === 'preview' && currentBill && (
          <BillPreview bill={currentBill} onBack={() => setMode('form')} printRef={printRef} />
        )}
        {mode === 'history' && <BillHistory onView={(bill) => { setCurrentBill(bill); setMode('preview'); }} />}
      </main>
    </div>
  );
}

export default App;
