// Mock data for frontend-only demo
export const mockMachines = [
  {
    _id: '1',
    machineId: 'CNC-001',
    name: 'CNC Milling Machine',
    type: 'CNC',
    location: 'Production Floor A',
    installationDate: '2020-01-15',
    status: 'operational',
    currentHealth: { temperature: 65, vibration: 3.2, load: 70 }
  },
  {
    _id: '2',
    machineId: 'PRESS-002',
    name: 'Hydraulic Press',
    type: 'Press',
    location: 'Production Floor B',
    installationDate: '2019-06-20',
    status: 'warning',
    currentHealth: { temperature: 82, vibration: 6.5, load: 88 }
  },
  {
    _id: '3',
    machineId: 'LATHE-003',
    name: 'Industrial Lathe',
    type: 'Lathe',
    location: 'Production Floor A',
    installationDate: '2021-03-10',
    status: 'operational',
    currentHealth: { temperature: 58, vibration: 2.8, load: 65 }
  },
  {
    _id: '4',
    machineId: 'WELD-004',
    name: 'Robotic Welder',
    type: 'Welding',
    location: 'Assembly Line 1',
    installationDate: '2022-08-05',
    status: 'down',
    currentHealth: { temperature: 95, vibration: 9.2, load: 98 }
  }
];

export const mockAlerts = [
  {
    _id: '1',
    machineId: { _id: '2', machineId: 'PRESS-002', name: 'Hydraulic Press' },
    type: 'temperature',
    severity: 'high',
    message: 'High temperature warning: 82°C approaching critical level',
    value: 82,
    threshold: 75,
    status: 'active',
    createdAt: new Date().toISOString()
  },
  {
    _id: '2',
    machineId: { _id: '4', machineId: 'WELD-004', name: 'Robotic Welder' },
    type: 'critical',
    severity: 'critical',
    message: 'Critical temperature detected: 95°C exceeds safe limit',
    value: 95,
    threshold: 90,
    status: 'active',
    createdAt: new Date().toISOString()
  }
];

export const mockTasks = [
  {
    _id: '1',
    machineId: { _id: '2', machineId: 'PRESS-002', name: 'Hydraulic Press' },
    assignedTo: { _id: '2', name: 'John Smith' },
    title: 'Inspect cooling system',
    description: 'Check coolant levels and inspect radiator',
    priority: 'high',
    status: 'in_progress',
    createdAt: new Date().toISOString()
  },
  {
    _id: '2',
    machineId: { _id: '4', machineId: 'WELD-004', name: 'Robotic Welder' },
    assignedTo: { _id: '4', name: 'Mike Davis' },
    title: 'Emergency repair - overheating',
    description: 'Critical temperature issue requires immediate attention',
    priority: 'critical',
    status: 'in_progress',
    createdAt: new Date().toISOString()
  }
];

export const mockTechnicians = [
  {
    _id: '2',
    name: 'John Smith',
    email: 'john@factory.com',
    role: 'technician',
    skills: ['mechanical', 'electrical'],
    phone: '+1234567890',
    isAvailable: true
  },
  {
    _id: '3',
    name: 'Sarah Johnson',
    email: 'sarah@factory.com',
    role: 'technician',
    skills: ['hydraulic', 'pneumatic'],
    phone: '+1234567891',
    isAvailable: true
  },
  {
    _id: '4',
    name: 'Mike Davis',
    email: 'mike@factory.com',
    role: 'technician',
    skills: ['electrical', 'automation'],
    phone: '+1234567892',
    isAvailable: false
  }
];

export const mockHealthLogs = (machineId) => {
  const logs = [];
  for (let i = 0; i < 20; i++) {
    logs.push({
      _id: `log-${i}`,
      machineId,
      temperature: 50 + Math.random() * 40,
      vibration: 2 + Math.random() * 6,
      load: 60 + Math.random() * 35,
      timestamp: new Date(Date.now() - i * 3600000).toISOString()
    });
  }
  return logs.reverse();
};

export const mockAnalytics = {
  machineAnalytics: [
    { machineId: 'CNC-001', name: 'CNC Milling Machine', type: 'CNC', totalDowntime: 120, taskCount: 3, mtbf: 1440, mttr: 40 },
    { machineId: 'PRESS-002', name: 'Hydraulic Press', type: 'Press', totalDowntime: 240, taskCount: 5, mtbf: 960, mttr: 48 },
    { machineId: 'LATHE-003', name: 'Industrial Lathe', type: 'Lathe', totalDowntime: 60, taskCount: 2, mtbf: 2160, mttr: 30 },
    { machineId: 'WELD-004', name: 'Robotic Welder', type: 'Welding', totalDowntime: 360, taskCount: 8, mtbf: 720, mttr: 45 }
  ],
  alertStatistics: [
    { _id: 'critical', count: 3 },
    { _id: 'high', count: 7 },
    { _id: 'medium', count: 5 },
    { _id: 'low', count: 2 }
  ],
  summary: {
    totalMachines: 4,
    totalDowntime: 780,
    totalTasks: 18
  }
};
