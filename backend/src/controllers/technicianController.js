const User = require('../models/User');

const getTechnicians = async (req, res) => {
  try {
    const technicians = await User.find({ role: 'technician' }).select('-password');
    res.json(technicians);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const toggleAvailability = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Technician not found' });
    await User.findByIdAndUpdate(req.params.id, { isAvailable: !user.isAvailable });
    res.json({ message: 'Availability updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getTechnicians, toggleAvailability };
