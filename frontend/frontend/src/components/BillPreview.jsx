// src/components/BillPreview.js
import React, { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';

const BillPreview = ({ bill, onBack }) => {
  const componentRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: bill.invoiceNo || 'Bill'
  });

  // ensure number formatting
  const fmt = v => Number(v).toFixed(2);

  return (
    <div className="card preview-card">
      <div ref={componentRef} className="print-area">
        <div className="receipt-header">
          <h2>HOTEL NAME</h2>
          <div className="meta">
            <div>Invoice: <strong>{bill.invoiceNo}</strong></div>
            <div>Date: {new Date(bill.createdAt || Date.now()).toLocaleString()}</div>
          </div>
        </div>

        <table className="receipt-table">
          <thead>
            <tr><th>Item</th><th>Qty</th><th>Price</th><th>Total</th></tr>
          </thead>
          <tbody>
            {bill.items.map((it, i) => (
              <tr key={i}>
                <td>{it.name}</td>
                <td style={{ textAlign: 'center' }}>{it.quantity}</td>
                <td style={{ textAlign: 'right' }}>{fmt(it.price)}</td>
                <td style={{ textAlign: 'right' }}>{fmt(it.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="totals">
          <div><span>Subtotal</span><span>{fmt(bill.subTotal)}</span></div>
          <div><span>Tax ({bill.taxPercent}%)</span><span>{fmt(bill.tax)}</span></div>
          <div className="grand"><span>Grand Total</span><span>{fmt(bill.grandTotal)}</span></div>
        </div>

        <div style={{ marginTop: 20, textAlign: 'center' }}>
          <div>Thank you! Visit Again.</div>
        </div>
      </div>

      <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
        <button className="btn" onClick={onBack}>← Back</button>
        <button className="btn btn-primary" onClick={handlePrint}>🖨️ Print</button>
      </div>
    </div>
  );
};

export default BillPreview;
