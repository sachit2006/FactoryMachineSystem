const Machine = require('../models/Machine');
const MaintenanceTask = require('../models/MaintenanceTask');
const Alert = require('../models/Alert');

const getAnalytics = async (req, res) => {
  try {
    const totalMachines = await Machine.countDocuments();
    const totalTasks = await MaintenanceTask.countDocuments();

    const downtimeResult = await MaintenanceTask.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$downtime' } } }
    ]);
    const totalDowntime = downtimeResult[0]?.total || 0;

    const machineAnalytics = await MaintenanceTask.aggregate([
      { $match: { status: 'completed' } },
      { $group: {
        _id: '$machineId',
        totalDowntime: { $sum: '$downtime' },
        taskCount: { $sum: 1 },
        mttr: { $avg: '$downtime' },
      }},
      { $lookup: { from: 'machines', localField: '_id', foreignField: '_id', as: 'machine' } },
      { $unwind: '$machine' },
      { $project: {
        machineId: '$machine.machineId',
        name: '$machine.name',
        type: '$machine.type',
        totalDowntime: 1,
        taskCount: 1,
        mttr: { $round: ['$mttr', 0] },
        mtbf: 0,
      }}
    ]);

    const alertStatistics = await Alert.aggregate([
      { $group: { _id: '$severity', count: { $sum: 1 } } }
    ]);

    res.json({ summary: { totalMachines, totalDowntime, totalTasks }, machineAnalytics, alertStatistics });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAnalytics };
