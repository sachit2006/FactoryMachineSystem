import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [filter, setFilter] = useState('active');

  useEffect(() => { fetchAlerts(); }, [filter]);

  const fetchAlerts = async () => {
    try {
      const { data } = await api.get(`/alerts?status=${filter}`);
      setAlerts(data);
    } catch (error) {
      console.error('Error fetching alerts:', error);
    }
  };

  const handleAcknowledge = async (alertId) => {
    try {
      await api.put(`/alerts/${alertId}/acknowledge`);
      fetchAlerts();
    } catch (error) {
      alert(error.response?.data?.message || 'Error acknowledging alert');
    }
  };

  const handleResolve = async (alertId) => {
    try {
      await api.put(`/alerts/${alertId}/resolve`);
      fetchAlerts();
    } catch (error) {
      alert(error.response?.data?.message || 'Error resolving alert');
    }
  };

  const getSeverityColor = (severity) => {
    const colors = {
      critical: 'bg-red-500 text-white',
      high: 'bg-orange-500 text-white',
      medium: 'bg-yellow-500 text-white',
      low: 'bg-blue-500 text-white'
    };
    return colors[severity] || 'bg-gray-500 text-white';
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Alerts</h1>

        {/* Filter Tabs */}
        <div className="flex space-x-4 mb-6">
          {['active', 'acknowledged', 'resolved'].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg font-semibold ${
                filter === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {/* Alerts List */}
        <div className="space-y-4">
          {alerts.length === 0 ? (
            <div className="card text-center text-gray-500">
              No {filter} alerts found
            </div>
          ) : (
            alerts.map(alert => (
              <div key={alert._id} className="card border-l-4 border-red-500">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className={`badge ${getSeverityColor(alert.severity)}`}>
                        {alert.severity}
                      </span>
                      <span className="font-semibold text-lg">
                        {alert.machineId?.name || 'Unknown Machine'}
                      </span>
                      <span className="text-sm text-gray-500">
                        {alert.machineId?.machineId}
                      </span>
                    </div>
                    <p className="text-gray-700 mb-2">{alert.message}</p>
                    <div className="flex space-x-4 text-sm text-gray-600">
                      <span>Type: {alert.type}</span>
                      <span>Value: {alert.value}</span>
                      <span>Threshold: {alert.threshold}</span>
                      <span>Time: {new Date(alert.createdAt).toLocaleString()}</span>
                    </div>
                    {alert.acknowledgedBy && (
                      <p className="text-sm text-gray-500 mt-2">
                        Acknowledged by {alert.acknowledgedBy.name} at{' '}
                        {new Date(alert.acknowledgedAt).toLocaleString()}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col space-y-2 ml-4">
                    {alert.status === 'active' && (
                      <button
                        onClick={() => handleAcknowledge(alert._id)}
                        className="btn-primary text-sm"
                      >
                        Acknowledge
                      </button>
                    )}
                    {alert.status === 'acknowledged' && (
                      <button
                        onClick={() => handleResolve(alert._id)}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 text-sm"
                      >
                        Resolve
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Alerts;
