const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  complaintNumber: {
    type: String,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['billing', 'power-outage', 'fault', 'meter-issue', 'other'],
    required: true
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['submitted', 'acknowledged', 'in-progress', 'resolved', 'closed'],
    default: 'submitted'
  },
  location: {
    address: String,
    latitude: Number,
    longitude: Number
  },
  attachments: [String],
  timeline: [{
    status: String,
    timestamp: Date,
    notes: String
  }],
  resolution: {
    notes: String,
    resolvedAt: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Auto-generate complaint number
complaintSchema.pre('save', async function(next) {
  if (!this.complaintNumber) {
    const count = await mongoose.model('Complaint').countDocuments();
    this.complaintNumber = `MEPCO-${Date.now()}-${count + 1}`;
  }
  next();
});

module.exports = mongoose.model('Complaint', complaintSchema);
