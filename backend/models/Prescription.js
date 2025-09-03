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
    enum: ['prescription', 'lab-report', 'x-ray', 'other'],
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'completed', 'expired'],
    default: 'active'
  },
  notes: {
    type: String,
    trim: true
  },
  reminderDate: {
    type: Date,
    required: true
  },
  // Cloudinary image details
  publicId: {
    type: String,
    required: true
  },
 
  originalFilename: {
    type: String
  },
  format: {
    type: String
  },
  bytes: {
    type: Number
  },
  thumbnail: {
    type: String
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
