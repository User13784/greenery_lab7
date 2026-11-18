const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  pharmacy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Pharmacy', 
    required: true 
  },
  createdDate: { type: Date, required: true },
  dueDate: { type: Date, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);