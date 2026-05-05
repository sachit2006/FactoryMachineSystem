const User = require('../models/User');
const Machine = require('../models/Machine');

const seedData = async () => {
  const count = await User.countDocuments();
  if (count > 0) return;

  await User.create([
    { name: 'Admin User', email: 'admin@factory.com', password: 'admin123', role: 'admin', phone: '+1000000000' },
    { name: 'John Smith', email: 'john@factory.com', password: 'tech123', role: 'technician', skills: ['mechanical', 'electrical'], phone: '+1234567890' },
    { name: 'Sarah Johnson', email: 'sarah@factory.com', password: 'tech123', role: 'technician', skills: ['hydraulic', 'pneumatic'], phone: '+1234567891' },
    { name: 'Mike Davis', email: 'mike@factory.com', password: 'tech123', role: 'technician', skills: ['electrical', 'automation'], phone: '+1234567892' },
  ]);

  await Machine.create([
    { machineId: 'CNC-001', name: 'CNC Milling Machine', type: 'CNC', location: 'Production Floor A', installationDate: '2020-01-15', status: 'operational', currentHealth: { temperature: 65, vibration: 3.2, load: 70 } },
    { machineId: 'PRESS-002', name: 'Hydraulic Press', type: 'Press', location: 'Production Floor B', installationDate: '2019-06-20', status: 'warning', currentHealth: { temperature: 82, vibration: 6.5, load: 88 } },
    { machineId: 'LATHE-003', name: 'Industrial Lathe', type: 'Lathe', location: 'Production Floor A', installationDate: '2021-03-10', status: 'operational', currentHealth: { temperature: 58, vibration: 2.8, load: 65 } },
    { machineId: 'WELD-004', name: 'Robotic Welder', type: 'Welding', location: 'Assembly Line 1', installationDate: '2022-08-05', status: 'down', currentHealth: { temperature: 95, vibration: 9.2, load: 98 } },
  ]);

  console.log('Seed data inserted');
};

module.exports = seedData;
