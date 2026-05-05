import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import api from '../services/api';
import Navbar from '../components/Navbar';

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchAnalytics(); }, []);

  const fetchAnalytics = async () => {
    try {
      const { data } = await api.get('/analytics');
      setAnalytics(data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !analytics) {
    return (
      <div>
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="text-xl">Loading analytics...</div>
        </div>
      </div>
    );
  }

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  const downtimeData = analytics.machineAnalytics.map(m => ({
    name: m.machineId,
    downtime: m.totalDowntime
  }));

  const mtbfData = analytics.machineAnalytics.map(m => ({
    name: m.machineId,
    mtbf: m.mtbf
  }));

  const mttrData = analytics.machineAnalytics.map(m => ({
    name: m.machineId,
    mttr: m.mttr
  }));

  const alertData = analytics.alertStatistics.map(stat => ({
    name: stat._id,
    value: stat.count
  }));

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Analytics Dashboard</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card bg-blue-50 border-l-4 border-blue-500">
            <h3 className="text-gray-600 text-sm font-semibold">Total Machines</h3>
            <p className="text-3xl font-bold text-blue-600">{analytics.summary.totalMachines}</p>
          </div>
          <div className="card bg-red-50 border-l-4 border-red-500">
            <h3 className="text-gray-600 text-sm font-semibold">Total Downtime</h3>
            <p className="text-3xl font-bold text-red-600">{analytics.summary.totalDowntime} min</p>
          </div>
          <div className="card bg-green-50 border-l-4 border-green-500">
            <h3 className="text-gray-600 text-sm font-semibold">Total Tasks</h3>
            <p className="text-3xl font-bold text-green-600">{analytics.summary.totalTasks}</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Downtime by Machine */}
          <div className="card">
            <h3 className="text-xl font-bold mb-4">Downtime by Machine (minutes)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={downtimeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="downtime" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* MTBF */}
          <div className="card">
            <h3 className="text-xl font-bold mb-4">MTBF - Mean Time Between Failures (minutes)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mtbfData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="mtbf" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* MTTR */}
          <div className="card">
            <h3 className="text-xl font-bold mb-4">MTTR - Mean Time To Repair (minutes)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mttrData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="mttr" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Alert Distribution */}
          <div className="card">
            <h3 className="text-xl font-bold mb-4">Alert Distribution by Severity</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={alertData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {alertData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Machine Details Table */}
        <div className="card mt-6">
          <h3 className="text-xl font-bold mb-4">Machine Performance Metrics</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Machine ID</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Type</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Downtime (min)</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Tasks</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">MTBF (min)</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">MTTR (min)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {analytics.machineAnalytics.map((machine, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm">{machine.machineId}</td>
                    <td className="px-4 py-3 text-sm">{machine.name}</td>
                    <td className="px-4 py-3 text-sm">{machine.type}</td>
                    <td className="px-4 py-3 text-sm text-right">{machine.totalDowntime}</td>
                    <td className="px-4 py-3 text-sm text-right">{machine.taskCount}</td>
                    <td className="px-4 py-3 text-sm text-right">{machine.mtbf}</td>
                    <td className="px-4 py-3 text-sm text-right">{machine.mttr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
