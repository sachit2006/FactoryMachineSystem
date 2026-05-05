const MaintenanceTask = require('../models/MaintenanceTask');
const User = require('../models/User');

const getTasks = async (req, res) => {
  try {
    const tasks = await MaintenanceTask.find()
      .populate('machineId', 'name machineId')
      .populate('assignedTo', 'name')
      .sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createTask = async (req, res) => {
  const { machineId, title, description, priority } = req.body;
  try {
    const tech = await User.findOne({ role: 'technician', isAvailable: true });
    if (tech) await User.findByIdAndUpdate(tech._id, { isAvailable: false });
    const task = await MaintenanceTask.create({ machineId, title, description, priority, assignedTo: tech?._id });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateTaskStatus = async (req, res) => {
  const { status } = req.body;
  try {
    const update = { status };
    if (status === 'in_progress') update.startedAt = new Date();
    if (status === 'completed') {
      update.completedAt = new Date();
      const task = await MaintenanceTask.findById(req.params.id);
      if (task?.startedAt) {
        update.downtime = Math.round((new Date() - task.startedAt) / 60000);
      }
      if (task?.assignedTo) await User.findByIdAndUpdate(task.assignedTo, { isAvailable: true });
    }
    await MaintenanceTask.findByIdAndUpdate(req.params.id, update);
    res.json({ message: 'Task updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getTasks, createTask, updateTaskStatus };
