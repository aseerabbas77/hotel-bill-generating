// src/components/BillForm.js
import React, { useState } from 'react';

const BillForm = ({ onGenerate }) => {
  const [items, setItems] = useState([{ name: '', quantity: 1, price: 0 }]);
  const [taxPercent, setTaxPercent] = useState(10); // default 10%

  const handleChange = (idx, field, value) => {
    const copy = [...items];
    if (field === 'quantity' || field === 'price') value = Number(value || 0);
    copy[idx][field] = value;
    setItems(copy);
  };

  const addItem = () => setItems([...items, { name: '', quantity: 1, price: 0 }]);
  const removeItem = (idx) => setItems(items.filter((_, i) => i !== idx));

  const calculateTotals = () => {
    const cleaned = items.map(i => ({ ...i, quantity: Number(i.quantity||0), price: Number(i.price||0) }));
    const subTotal = cleaned.reduce((s, it) => s + (it.quantity * it.price), 0);
    const tax = +(subTotal * (Number(taxPercent) / 100)).toFixed(2);
    const grandTotal = +(subTotal + tax).toFixed(2);
    return { items: cleaned.map(it => ({ ...it, total: +(it.quantity * it.price).toFixed(2) })), subTotal, tax, grandTotal, taxPercent };
  };

  const handleGenerate = () => {
    const payload = calculateTotals();
    onGenerate(payload);
  };

  return (
    <div className="card form-card">
      <h2>New Bill</h2>

      <div className="items-list">
        {items.map((it, idx) => (
          <div className="item-row" key={idx}>
            <input className="input item-name" placeholder="Item name" value={it.name}
              onChange={(e) => handleChange(idx, 'name', e.target.value)} />
            <input className="input item-qty" type="number" min="0" value={it.quantity}
              onChange={(e) => handleChange(idx, 'quantity', e.target.value)} />
            <input className="input item-price" type="number" min="0" step="0.01" value={it.price}
              onChange={(e) => handleChange(idx, 'price', e.target.value)} />
            <button className="btn btn-danger" onClick={() => removeItem(idx)}>×</button>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
        <button className="btn" onClick={addItem}>+ Add Item</button>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
          <label style={{ color: '#666' }}>Tax %</label>
          <input className="input tax-input" type="number" value={taxPercent} onChange={(e) => setTaxPercent(e.target.value)} />
        </div>
      </div>

      <div style={{ marginTop: 14 }}>
        <button className="btn btn-primary" onClick={handleGenerate}>Generate & Save Bill</button>
      </div>
    </div>
  );
};

export default BillForm;
