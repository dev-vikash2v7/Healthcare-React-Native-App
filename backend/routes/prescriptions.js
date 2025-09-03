const express = require('express');
const router = express.Router();
const Prescription = require('../models/Prescription');
const auth = require('../middleware/auth');

// Get all prescriptions for a user
router.get('/', auth, async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ userId: req.user.id })
      .sort({ uploadDate: -1 });
    
    res.json(prescriptions);
  } catch (error) {
    console.error('Error fetching prescriptions:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create a new prescription
router.post('/', auth, async (req, res) => {
  try {
    const {
      name,
      type,
      status,
      notes,
      reminderDate,
      publicId,
      secureUrl,
      originalFilename,
      format,
      bytes,
      thumbnail
    } = req.body;

    const prescription = new Prescription({
      userId: req.user.id,
      name,
      type,
      status,
      notes,
      reminderDate,
      publicId,
      secureUrl,
      originalFilename,
      format,
      bytes,
      thumbnail
    });

    await prescription.save();
    res.status(201).json(prescription);
  } catch (error) {
    console.error('Error creating prescription:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update a prescription
router.put('/:id', auth, async (req, res) => {
  try {
    const prescription = await Prescription.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found' });
    }

    const updatedPrescription = await Prescription.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updatedPrescription);
  } catch (error) {
    console.error('Error updating prescription:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete a prescription
router.delete('/:id', auth, async (req, res) => {
  try {
    const prescription = await Prescription.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found' });
    }

    await Prescription.findByIdAndDelete(req.params.id);
    res.json({ message: 'Prescription deleted successfully' });
  } catch (error) {
    console.error('Error deleting prescription:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get prescription by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const prescription = await Prescription.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found' });
    }

    res.json(prescription);
  } catch (error) {
    console.error('Error fetching prescription:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
