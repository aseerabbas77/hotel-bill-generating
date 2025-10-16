// models/Bill.js
const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  quantity: { type: Number, default: 1 },
  price: { type: Number, required: true },
  total: { type: Number, required: true }
});

const BillSchema = new mongoose.Schema({
  invoiceNo: { type: String, required: true, unique: true },
  items: [ItemSchema],
  subTotal: Number,
  taxPercent: { type: Number, default: 0 },
  tax: Number,
  grandTotal: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Bill', BillSchema);
