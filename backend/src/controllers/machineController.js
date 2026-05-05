const Machine = require('../models/Machine');
const HealthLog = require('../models/HealthLog');
const Alert = require('../models/Alert');

const THRESHOLDS = {
  temperature: { warning: 75, critical: 90 },
  vibration: { warning: 5, critical: 8 },
  load: { warning: 85, critical: 95 },
};

const getMachines = async (req, res) => {
  try {
    res.json(await Machine.find().sort({ createdAt: -1 }));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getMachine = async (req, res) => {
  try {
    const machine = await Machine.findById(req.params.id);
    if (!machine) return res.status(404).json({ message: 'Machine not found' });
    res.json(machine);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createMachine = async (req, res) => {
  try {
    const machine = await Machine.create(req.body);
    res.status(201).json(machine);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateHealth = async (req, res) => {
  const { temperature, vibration, load } = req.body;
  try {
    let status = 'operational';
    const alerts = [];

    for (const [param, val] of [['temperature', temperature], ['vibration', vibration], ['load', load]]) {
      const t = THRESHOLDS[param];
      if (val >= t.critical) {
        status = 'down';
        alerts.push({ type: param, severity: 'critical', value: val, threshold: t.critical, message: `Critical ${param}: ${val}` });
      } else if (val >= t.warning) {
        if (status !== 'down') status = 'warning';
        alerts.push({ type: param, severity: 'high', value: val, threshold: t.warning, message: `High ${param} warning: ${val}` });
      }
    }

    await Machine.findByIdAndUpdate(req.params.id, { currentHealth: { temperature, vibration, load }, status });
    await HealthLog.create({ machineId: req.params.id, temperature, vibration, load });

    for (const a of alerts) {
      await Alert.create({ machineId: req.params.id, ...a });
    }

    res.json({ status, alertsGenerated: alerts.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getHealthLogs = async (req, res) => {
  try {
    const logs = await HealthLog.find({ machineId: req.params.id }).sort({ timestamp: -1 }).limit(50);
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getMachines, getMachine, createMachine, updateHealth, getHealthLogs };
