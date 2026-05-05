import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import api from '../services/api';
import Navbar from '../components/Navbar';

const MachineDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [machine, setMachine] = useState(null);
  const [healthLogs, setHealthLogs] = useState([]);
  const [sensorData, setSensorData] = useState({ temperature: 60, vibration: 3, load: 70 });
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchMachineData(); }, [id]);

  const fetchMachineData = async () => {
    try {
      const [machineRes, logsRes] = await Promise.all([
        api.get(`/machines/${id}`),
        api.get(`/machines/${id}/health`),
      ]);
      setMachine(machineRes.data);
      setHealthLogs(logsRes.data);
      setSensorData(machineRes.data.currentHealth);
    } catch (error) {
      console.error('Error fetching machine data:', error);
    } finally {
      setLoading(false);
    }
  };

  const simulateSensorData = () => {
    setSensorData({
      temperature: Math.max(40, Math.min(100, sensorData.temperature + (Math.random() - 0.5) * 10)),
      vibration: Math.max(1, Math.min(10, sensorData.vibration + (Math.random() - 0.5) * 2)),
      load: Math.max(50, Math.min(100, sensorData.load + (Math.random() - 0.5) * 15))
    });
  };

  const handleUpdateHealth = async () => {
    try {
      await api.post(`/machines/${id}/health`, {
        temperature: parseFloat(sensorData.temperature.toFixed(1)),
        vibration: parseFloat(sensorData.vibration.toFixed(1)),
        load: parseFloat(sensorData.load.toFixed(1)),
      });
      alert('Health data updated successfully');
      fetchMachineData();
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating health data');
    }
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

  const chartData = healthLogs.map(log => ({
    time: new Date(log.timestamp).toLocaleTimeString(),
    temperature: log.temperature,
    vibration: log.vibration,
    load: log.load
  }));

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <button onClick={() => navigate('/machines')} className="mb-4 text-blue-600 hover:underline">
          ← Back to Machines
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Machine Info */}
          <div className="card lg:col-span-1">
            <h2 className="text-2xl font-bold mb-4">{machine.name}</h2>
            <div className="space-y-3">
              <div>
                <span className="font-semibold">Machine ID:</span>
                <p>{machine.machineId}</p>
              </div>
              <div>
                <span className="font-semibold">Type:</span>
                <p>{machine.type}</p>
              </div>
              <div>
                <span className="font-semibold">Location:</span>
                <p>{machine.location}</p>
              </div>
              <div>
                <span className="font-semibold">Status:</span>
                <p className="capitalize">{machine.status}</p>
              </div>
              <div>
                <span className="font-semibold">Installation Date:</span>
                <p>{new Date(machine.installationDate).toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          {/* Sensor Simulation */}
          <div className="card lg:col-span-2">
            <h3 className="text-xl font-bold mb-4">Sensor Data Simulation</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Temperature: {sensorData.temperature.toFixed(1)}°C
                </label>
                <input
                  type="range"
                  min="40"
                  max="100"
                  step="0.1"
                  value={sensorData.temperature}
                  onChange={(e) => setSensorData({...sensorData, temperature: parseFloat(e.target.value)})}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Vibration: {sensorData.vibration.toFixed(1)} mm/s
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="0.1"
                  value={sensorData.vibration}
                  onChange={(e) => setSensorData({...sensorData, vibration: parseFloat(e.target.value)})}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Load: {sensorData.load.toFixed(1)}%
                </label>
                <input
                  type="range"
                  min="50"
                  max="100"
                  step="0.1"
                  value={sensorData.load}
                  onChange={(e) => setSensorData({...sensorData, load: parseFloat(e.target.value)})}
                  className="w-full"
                />
              </div>
              <div className="flex space-x-4">
                <button onClick={simulateSensorData} className="btn-secondary">
                  Simulate Random Data
                </button>
                <button onClick={handleUpdateHealth} className="btn-primary">
                  Update Health Data
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Health History Chart */}
        <div className="card mt-6">
          <h3 className="text-xl font-bold mb-4">Health History</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="temperature" stroke="#ef4444" name="Temperature (°C)" />
              <Line type="monotone" dataKey="vibration" stroke="#3b82f6" name="Vibration (mm/s)" />
              <Line type="monotone" dataKey="load" stroke="#10b981" name="Load (%)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default MachineDetail;
