import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';

const Technicians = () => {
  const [technicians, setTechnicians] = useState([]);

  useEffect(() => { fetchTechnicians(); }, []);

  const fetchTechnicians = async () => {
    try {
      const { data } = await api.get('/technicians');
      setTechnicians(data);
    } catch (error) {
      console.error('Error fetching technicians:', error);
    }
  };

  const toggleAvailability = async (techId) => {
    try {
      await api.put(`/technicians/${techId}/availability`);
      fetchTechnicians();
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating technician');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Technicians</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technicians.map(tech => (
            <div key={tech._id} className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold">{tech.name}</h3>
                  <p className="text-sm text-gray-600">{tech.email}</p>
                </div>
                <span className={`badge ${
                  tech.isAvailable
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {tech.isAvailable ? 'Available' : 'Busy'}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div>
                  <span className="font-semibold text-sm">Phone:</span>
                  <p className="text-sm">{tech.phone || 'N/A'}</p>
                </div>
                <div>
                  <span className="font-semibold text-sm">Skills:</span>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {tech.skills?.map((skill, idx) => (
                      <span key={idx} className="badge bg-blue-100 text-blue-800 text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => toggleAvailability(tech._id, tech.isAvailable)}
                className={`w-full px-4 py-2 rounded-lg transition-colors ${
                  tech.isAvailable
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-green-600 hover:bg-green-700 text-white'
                }`}
              >
                Mark as {tech.isAvailable ? 'Unavailable' : 'Available'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Technicians;
