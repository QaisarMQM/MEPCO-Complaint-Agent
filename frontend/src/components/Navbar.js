import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ onLogout }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold">⚡</span>
            <span className="text-xl font-bold">MEPCO Complaint</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="hover:text-blue-200 transition">Dashboard</Link>
            <Link to="/complaints" className="hover:text-blue-200 transition">My Complaints</Link>
            <Link to="/new-complaint" className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded transition">New Complaint</Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="hidden md:inline text-sm">{user?.name}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className="md:hidden mt-4 flex flex-col space-y-2">
          <Link to="/" className="block hover:text-blue-200 transition">Dashboard</Link>
          <Link to="/complaints" className="block hover:text-blue-200 transition">My Complaints</Link>
          <Link to="/new-complaint" className="block bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded text-center transition">New Complaint</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
