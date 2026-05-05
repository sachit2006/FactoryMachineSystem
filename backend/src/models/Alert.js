const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  machineId: { type: mongoose.Schema.Types.ObjectId, ref: 'Machine', required: true },
  type: { type: String, enum: ['temperature', 'vibration', 'load', 'critical'] },
  severity: { type: String, enum: ['low', 'medium', 'high', 'critical'] },
  message: String,
  value: Number,
  threshold: Number,
  status: { type: String, enum: ['active', 'acknowledged', 'resolved'], default: 'active' },
  acknowledgedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  acknowledgedAt: Date,
}, { timestamps: true });

module.exports = mongoose.model('Alert', alertSchema);
