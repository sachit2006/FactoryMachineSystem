import React from 'react';

const MachineCard = ({ machine, onClick }) => {
  const getStatusColor = (status) => {
    const colors = {
      operational: 'bg-green-100 text-green-800 border-green-300',
      warning: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      maintenance: 'bg-blue-100 text-blue-800 border-blue-300',
      down: 'bg-red-100 text-red-800 border-red-300'
    };
    return colors[status] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  const getHealthBar = (value, max = 100) => {
    const percentage = (value / max) * 100;
    let color = 'bg-green-500';
    if (percentage > 85) color = 'bg-red-500';
    else if (percentage > 70) color = 'bg-yellow-500';
    return { percentage, color };
  };

  return (
    <div
      onClick={onClick}
      className={`card border-2 cursor-pointer hover:shadow-xl transition-shadow ${getStatusColor(machine.status)}`}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold">{machine.name}</h3>
          <p className="text-sm text-gray-600">{machine.machineId}</p>
        </div>
        <span className={`badge ${getStatusColor(machine.status)}`}>
          {machine.status}
        </span>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="font-semibold">Type:</span>
          <span>{machine.type}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">Location:</span>
          <span>{machine.location}</span>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span>Temperature</span>
            <span>{machine.currentHealth?.temperature || 0}°C</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full ${getHealthBar(machine.currentHealth?.temperature || 0, 100).color}`}
              style={{ width: `${getHealthBar(machine.currentHealth?.temperature || 0, 100).percentage}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span>Vibration</span>
            <span>{machine.currentHealth?.vibration || 0} mm/s</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full ${getHealthBar(machine.currentHealth?.vibration || 0, 10).color}`}
              style={{ width: `${getHealthBar(machine.currentHealth?.vibration || 0, 10).percentage}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span>Load</span>
            <span>{machine.currentHealth?.load || 0}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full ${getHealthBar(machine.currentHealth?.load || 0).color}`}
              style={{ width: `${machine.currentHealth?.load || 0}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MachineCard;
