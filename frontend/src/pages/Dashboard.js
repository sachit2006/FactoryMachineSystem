import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import MachineCard from '../components/MachineCard';
import Navbar from '../components/Navbar';

const Dashboard = () => {
  const [machines, setMachines] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [machinesRes, alertsRes, tasksRes] = await Promise.all([
        api.get('/machines'),
        api.get('/alerts?status=active'),
        api.get('/maintenance'),
      ]);
      setMachines(machinesRes.data);
      setAlerts(alertsRes.data);
      setTasks(tasksRes.data.filter(t => t.status === 'in_progress'));
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = {
    total: machines.length,
    operational: machines.filter(m => m.status === 'operational').length,
    warning: machines.filter(m => m.status === 'warning').length,
    down: machines.filter(m => m.status === 'down').length,
    activeAlerts: alerts.length,
    activeTasks: tasks.length
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="text-xl">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card bg-blue-50 border-l-4 border-blue-500">
            <h3 className="text-gray-600 text-sm font-semibold">Total Machines</h3>
            <p className="text-3xl font-bold text-blue-600">{stats.total}</p>
          </div>
          <div className="card bg-green-50 border-l-4 border-green-500">
            <h3 className="text-gray-600 text-sm font-semibold">Operational</h3>
            <p className="text-3xl font-bold text-green-600">{stats.operational}</p>
          </div>
          <div className="card bg-yellow-50 border-l-4 border-yellow-500">
            <h3 className="text-gray-600 text-sm font-semibold">Warning</h3>
            <p className="text-3xl font-bold text-yellow-600">{stats.warning}</p>
          </div>
          <div className="card bg-red-50 border-l-4 border-red-500">
            <h3 className="text-gray-600 text-sm font-semibold">Down</h3>
            <p className="text-3xl font-bold text-red-600">{stats.down}</p>
          </div>
        </div>

        {/* Active Alerts */}
        {alerts.length > 0 && (
          <div className="card mb-8 bg-red-50 border-l-4 border-red-500">
            <h2 className="text-xl font-bold mb-4 text-red-800">
              Active Alerts ({alerts.length})
            </h2>
            <div className="space-y-2">
              {alerts.slice(0, 5).map(alert => (
                <div key={alert._id} className="bg-white p-3 rounded border border-red-200">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold">{alert.machineId?.name}</p>
                      <p className="text-sm text-gray-600">{alert.message}</p>
                    </div>
                    <span className={`badge ${
                      alert.severity === 'critical' ? 'bg-red-500 text-white' :
                      alert.severity === 'high' ? 'bg-orange-500 text-white' :
                      'bg-yellow-500 text-white'
                    }`}>
                      {alert.severity}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => navigate('/alerts')}
              className="mt-4 text-blue-600 hover:underline"
            >
              View all alerts →
            </button>
          </div>
        )}

        {/* Machine Cards */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Machines</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {machines.map(machine => (
              <MachineCard
                key={machine._id}
                machine={machine}
                onClick={() => navigate(`/machines/${machine._id}`)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
