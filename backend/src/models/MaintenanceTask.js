const mongoose = require('mongoose');

const maintenanceTaskSchema = new mongoose.Schema({
  machineId: { type: mongoose.Schema.Types.ObjectId, ref: 'Machine', required: true },
  alertId: { type: mongoose.Schema.Types.ObjectId, ref: 'Alert' },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: { type: String, required: true },
  description: String,
  priority: { type: String, enum: ['low', 'medium', 'high', 'critical'], default: 'medium' },
  status: { type: String, enum: ['assigned', 'in_progress', 'completed', 'cancelled'], default: 'assigned' },
  scheduledDate: Date,
  startedAt: Date,
  completedAt: Date,
  notes: String,
  downtime: Number,
}, { timestamps: true });

module.exports = mongoose.model('MaintenanceTask', maintenanceTaskSchema);
