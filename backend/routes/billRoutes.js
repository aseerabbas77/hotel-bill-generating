// routes/billRoutes.js
const express = require('express');
const router = express.Router();
const Bill = require('../models/Bill');

// helper to generate invoice no
function generateInvoiceNo() {
  const d = new Date();
  const YYYY = d.getFullYear();
  const MM = String(d.getMonth() + 1).padStart(2, '0');
  const DD = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');
  return `BILL-${YYYY}${MM}${DD}-${hh}${mm}${ss}`;
}

// POST /api/bills - create and save a bill
router.post('/', async (req, res) => {
  try {
    const { items = [], taxPercent = 0 } = req.body;

    // ensure items have totals and numbers
    const cleanedItems = (items || []).map(it => {
      const qty = Number(it.quantity) || 0;
      const price = Number(it.price) || 0;
      return {
        name: (it.name || '').trim() || 'Item',
        quantity: qty,
        price,
        total: Math.round((qty * price) * 100) / 100
      };
    });

    const subTotal = cleanedItems.reduce((s, i) => s + i.total, 0);
    const tax = Math.round((subTotal * Number(taxPercent) / 100) * 100) / 100;
    const grandTotal = Math.round((subTotal + tax) * 100) / 100;

    // invoice number
    const invoiceNo = generateInvoiceNo();

    const newBill = new Bill({
      invoiceNo,
      items: cleanedItems,
      subTotal,
      taxPercent,
      tax,
      grandTotal
    });

    const saved = await newBill.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// GET /api/bills - list all bills
router.get('/', async (req, res) => {
  try {
    const bills = await Bill.find().sort({ createdAt: -1 }).limit(200);
    res.json(bills);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/bills/:id
router.get('/:id', async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id);
    if (!bill) return res.status(404).json({ message: 'Bill not found' });
    res.json(bill);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
