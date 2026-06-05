import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { formatDistanceToNow, format } from 'date-fns';

const ComplaintDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchComplaint();
  }, [id]);

  const fetchComplaint = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/complaints/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setComplaint(response.data);
    } catch (error) {
      console.error('Error fetching complaint:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'submitted':
        return 'bg-yellow-100 text-yellow-800';
      case 'acknowledged':
        return 'bg-blue-100 text-blue-800';
      case 'in-progress':
        return 'bg-purple-100 text-purple-800';
      case 'resolved':
        return 'bg-green-100 text-green-800';
      case 'closed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading complaint...</p>
        </div>
      </div>
    );
  }

  if (!complaint) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-xl">Complaint not found</p>
          <button
            onClick={() => navigate('/complaints')}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Back to Complaints
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <button
          onClick={() => navigate('/complaints')}
          className="text-blue-600 hover:text-blue-700 mb-6 font-semibold"
        >
          ← Back to Complaints
        </button>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-800">{complaint.title}</h1>
              <p className="text-gray-500 mt-2">#{complaint.complaintNumber}</p>
            </div>
            <div className="space-y-2 text-right">
              <span className={`inline-block px-4 py-2 rounded-full font-semibold ${getStatusColor(complaint.status)}`}>
                {complaint.status.replace('-', ' ').toUpperCase()}
              </span>
              <span className={`inline-block px-4 py-2 rounded-full font-semibold ml-2 ${getPriorityColor(complaint.priority)}`}>
                {complaint.priority.toUpperCase()}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <p className="text-gray-600 text-sm font-semibold mb-1">Category</p>
              <p className="text-gray-800">{complaint.category.replace('-', ' ')}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm font-semibold mb-1">Created</p>
              <p className="text-gray-800">{format(new Date(complaint.createdAt), 'PPpp')}</p>
            </div>
            {complaint.location?.address && (
              <div>
                <p className="text-gray-600 text-sm font-semibold mb-1">Location</p>
                <p className="text-gray-800">{complaint.location.address}</p>
              </div>
            )}
            {complaint.updatedAt && (
              <div>
                <p className="text-gray-600 text-sm font-semibold mb-1">Last Updated</p>
                <p className="text-gray-800">{formatDistanceToNow(new Date(complaint.updatedAt), { addSuffix: true })}</p>
              </div>
            )}
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Description</h2>
            <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded">
              {complaint.description}
            </p>
          </div>

          {complaint.timeline && complaint.timeline.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Timeline</h2>
              <div className="space-y-4">
                {complaint.timeline.map((event, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
                      {index < complaint.timeline.length - 1 && <div className="w-1 h-8 bg-gray-300"></div>}
                    </div>
                    <div className="pb-4">
                      <p className="font-semibold text-gray-800">{event.status.replace('-', ' ')}</p>
                      <p className="text-gray-500 text-sm">{format(new Date(event.timestamp), 'PPpp')}</p>
                      {event.notes && <p className="text-gray-700 mt-2">{event.notes}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {complaint.resolution?.notes && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <h2 className="text-xl font-bold text-green-800 mb-2">Resolution</h2>
              <p className="text-green-700">{complaint.resolution.notes}</p>
              {complaint.resolution.resolvedAt && (
                <p className="text-green-600 text-sm mt-2">
                  Resolved on {format(new Date(complaint.resolution.resolvedAt), 'PPpp')}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetail;
