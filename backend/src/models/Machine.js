const mongoose = require('mongoose');

const machineSchema = new mongoose.Schema({
  machineId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  type: { type: String, required: true },
  location: String,
  installationDate: Date,
  status: { type: String, enum: ['operational', 'maintenance', 'down', 'warning'], default: 'operational' },
  currentHealth: {
    temperature: { type: Number, default: 60 },
    vibration: { type: Number, default: 3 },
    load: { type: Number, default: 70 },
  },
  specifications: {
    manufacturer: String,
    model: String,
    serialNumber: String,
  },
}, { timestamps: true });

module.exports = mongoose.model('Machine', machineSchema);
