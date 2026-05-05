import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import MachineCard from '../components/MachineCard';
import { useAuth } from '../context/AuthContext';

const Machines = () => {
  const [machines, setMachines] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ machineId: '', name: '', type: '', location: '', installationDate: '' });
  const { isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => { fetchMachines(); }, []);

  const fetchMachines = async () => {
    try {
      const { data } = await api.get('/machines');
      setMachines(data);
    } catch (error) {
      console.error('Error fetching machines:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/machines', formData);
      setShowModal(false);
      setFormData({ machineId: '', name: '', type: '', location: '', installationDate: '' });
      fetchMachines();
    } catch (error) {
      alert(error.response?.data?.message || 'Error creating machine');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Machines</h1>
          {isAdmin && (
            <button onClick={() => setShowModal(true)} className="btn-primary">
              + Add Machine
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {machines.map(machine => (
            <MachineCard
              key={machine._id}
              machine={machine}
              onClick={() => navigate(`/machines/${machine._id}`)}
            />
          ))}
        </div>

        {/* Add Machine Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-md w-full">
              <h2 className="text-2xl font-bold mb-4">Add New Machine</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Machine ID</label>
                  <input
                    type="text"
                    value={formData.machineId}
                    onChange={(e) => setFormData({...formData, machineId: e.target.value})}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Type</label>
                  <input
                    type="text"
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Installation Date</label>
                  <input
                    type="date"
                    value={formData.installationDate}
                    onChange={(e) => setFormData({...formData, installationDate: e.target.value})}
                    className="input-field"
                    required
                  />
                </div>
                <div className="flex space-x-4">
                  <button type="submit" className="btn-primary flex-1">Create</button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Machines;
