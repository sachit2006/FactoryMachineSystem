const Alert = require('../models/Alert');

const getAlerts = async (req, res) => {
  const status = req.query.status || 'active';
  try {
    const alerts = await Alert.find({ status })
      .populate('machineId', 'name machineId')
      .populate('acknowledgedBy', 'name')
      .sort({ createdAt: -1 });
    res.json(alerts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const acknowledgeAlert = async (req, res) => {
  try {
    await Alert.findByIdAndUpdate(req.params.id, {
      status: 'acknowledged',
      acknowledgedBy: req.user.id,
      acknowledgedAt: new Date(),
    });
    res.json({ message: 'Alert acknowledged' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const resolveAlert = async (req, res) => {
  try {
    await Alert.findByIdAndUpdate(req.params.id, { status: 'resolved' });
    res.json({ message: 'Alert resolved' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAlerts, acknowledgeAlert, resolveAlert };
