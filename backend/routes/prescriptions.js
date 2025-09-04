const express = require('express');
const router = express.Router();
const Prescription = require('../models/Prescription');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ userId: req.user.id })
      .sort({ uploadDate: -1 });

      // console.log('Fetched prescriptions:', prescriptions);
    
    res.json({data :prescriptions , success: true});
  } catch (error) {
    console.error('Error fetching prescriptions:', error);
    res.status(500).json({ message: 'Server error' , success: false});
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
      takingTime,
      takingDays,
      startingDate,
      url,
      bytes,
    } = req.body;

    const prescription = new Prescription({
      userId: req.user.id,
      name,
      type,
      status,
      notes,
      bytes,
      takingTime,
      takingDays,
      startingDate,
      url,
    });

    await prescription.save();
    res.status(201).json(prescription);
  } catch (error) {
    console.error('Error creating prescription:', error);
    res.status(500).json({ message: 'Server error' });
  }
});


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

module.exports = router;
