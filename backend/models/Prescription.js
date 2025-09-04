const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    enum: ['prescription', 'lab-report', 'x-ray', 'other' , `medicine`],
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'completed', 'expired'],
    default: 'active'
  },
  url: {
    type: String,
    trim: true , 
    required: true
  },
  notes: {
    type: String,
    trim: true
  },
  takingTime: {
    type: String,
    required: false
  },
  takingDays: {
    type: Number,
    required: false
  },
  startingDate: {
    type: String,
    required: false
  },
  format: {
    type: String
  },
  bytes: {
    type: Number
  },

  uploadDate: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for better query performance
prescriptionSchema.index({ userId: 1, uploadDate: -1 });
prescriptionSchema.index({ userId: 1, status: 1 });

module.exports = mongoose.model('Prescription', prescriptionSchema);
