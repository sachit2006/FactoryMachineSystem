import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link to="/dashboard" className="text-xl font-bold">
              Factory Maintenance
            </Link>
            <div className="hidden md:flex space-x-4">
              <Link
                to="/dashboard"
                className={`px-3 py-2 rounded ${isActive('/dashboard') ? 'bg-blue-700' : 'hover:bg-blue-500'}`}
              >
                Dashboard
              </Link>
              <Link
                to="/machines"
                className={`px-3 py-2 rounded ${isActive('/machines') ? 'bg-blue-700' : 'hover:bg-blue-500'}`}
              >
                Machines
              </Link>
              <Link
                to="/alerts"
                className={`px-3 py-2 rounded ${isActive('/alerts') ? 'bg-blue-700' : 'hover:bg-blue-500'}`}
              >
                Alerts
              </Link>
              <Link
                to="/maintenance"
                className={`px-3 py-2 rounded ${isActive('/maintenance') ? 'bg-blue-700' : 'hover:bg-blue-500'}`}
              >
                Maintenance
              </Link>
              {isAdmin && (
                <Link
                  to="/technicians"
                  className={`px-3 py-2 rounded ${isActive('/technicians') ? 'bg-blue-700' : 'hover:bg-blue-500'}`}
                >
                  Technicians
                </Link>
              )}
              <Link
                to="/analytics"
                className={`px-3 py-2 rounded ${isActive('/analytics') ? 'bg-blue-700' : 'hover:bg-blue-500'}`}
              >
                Analytics
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm">
              {user?.name} ({user?.role})
            </span>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
