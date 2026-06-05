import React from 'react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';

const ComplaintCard = ({ complaint }) => {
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
        return 'text-red-600';
      case 'high':
        return 'text-orange-600';
      case 'medium':
        return 'text-yellow-600';
      case 'low':
        return 'text-green-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <Link to={`/complaints/${complaint._id}`}>
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition cursor-pointer border-l-4 border-blue-500">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-bold text-gray-800">{complaint.title}</h3>
            <p className="text-sm text-gray-500">{complaint.complaintNumber}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(complaint.status)}`}>
            {complaint.status.replace('-', ' ')}
          </span>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{complaint.description}</p>
        
        <div className="flex justify-between items-center text-sm">
          <div className="space-x-4">
            <span className="inline-block">
              <span className="font-semibold text-gray-700">Category: </span>
              <span className="text-gray-600">{complaint.category.replace('-', ' ')}</span>
            </span>
            <span className={`inline-block font-semibold ${getPriorityColor(complaint.priority)}`}>
              {complaint.priority.toUpperCase()}
            </span>
          </div>
          <span className="text-gray-500">{formatDistanceToNow(new Date(complaint.createdAt), { addSuffix: true })}</span>
        </div>
      </div>
    </Link>
  );
};

export default ComplaintCard;
