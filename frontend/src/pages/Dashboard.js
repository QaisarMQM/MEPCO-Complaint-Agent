import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import StatCard from '../components/StatCard';
import ComplaintCard from '../components/ComplaintCard';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const headers = { Authorization: `Bearer ${token}` };
      
      const [statsRes, complaintsRes] = await Promise.all([
        axios.get(`${process.env.REACT_APP_API_URL}/dashboard/stats`, { headers }),
        axios.get(`${process.env.REACT_APP_API_URL}/dashboard/recent`, { headers })
      ]);

      setStats(statsRes.data);
      setRecentComplaints(complaintsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Welcome to Your Dashboard</h1>
          <p className="text-gray-600">Track and manage your complaints efficiently</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading your dashboard...</p>
          </div>
        ) : (
          <>
            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
              <StatCard
                title="Total Complaints"
                value={stats?.total || 0}
                icon="📋"
                color="border-blue-500"
              />
              <StatCard
                title="Pending"
                value={stats?.pending || 0}
                icon="⏳"
                color="border-yellow-500"
              />
              <StatCard
                title="In Progress"
                value={stats?.inProgress || 0}
                icon="🔄"
                color="border-purple-500"
              />
              <StatCard
                title="Resolved"
                value={stats?.resolved || 0}
                icon="✅"
                color="border-green-500"
              />
              <StatCard
                title="Closed"
                value={stats?.closed || 0}
                icon="📁"
                color="border-gray-500"
              />
            </div>

            {/* Action Buttons */}
            <div className="mb-8 flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/new-complaint')}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition"
              >
                📝 New Complaint
              </button>
              <button
                onClick={() => navigate('/complaints')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition"
              >
                📊 View All Complaints
              </button>
            </div>

            {/* Recent Complaints */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Recent Complaints</h2>
              {recentComplaints.length > 0 ? (
                <div className="space-y-4">
                  {recentComplaints.slice(0, 5).map(complaint => (
                    <ComplaintCard key={complaint._id} complaint={complaint} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">No complaints yet. Create your first complaint!</p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
