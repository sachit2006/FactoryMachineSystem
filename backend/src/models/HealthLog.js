const mongoose = require('mongoose');

const healthLogSchema = new mongoose.Schema({
  machineId: { type: mongoose.Schema.Types.ObjectId, ref: 'Machine', required: true },
  temperature: Number,
  vibration: Number,
  load: Number,
  source: { type: String, enum: ['manual', 'sensor'], default: 'sensor' },
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model('HealthLog', healthLogSchema);
