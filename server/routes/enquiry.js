const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');
const Newsletter = require('../models/Newsletter');

// @route   POST api/enquiry
// @desc    Submit an enquiry
// @access  Public
router.post('/enquiry', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    // Simple validation
    if (!name || !email || !phone || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please enter all required fields: Name, Email, Phone, and Message.'
      });
    }

    // Save to MongoDB
    const newEnquiry = new Enquiry({
      name,
      email,
      phone,
      message
    });

    await newEnquiry.save();

    return res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully! We will get in touch soon.',
      data: newEnquiry
    });
  } catch (error) {
    console.error('Error submitting enquiry:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.'
    });
  }
});

// @route   POST api/newsletter
// @desc    Subscribe to newsletter
// @access  Public
router.post('/newsletter', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.'
      });
    }

    // Check if email already subscribed
    const existing = await Newsletter.findOne({ email });
    if (existing) {
      return res.status(200).json({
        success: true,
        message: 'You are already subscribed to our newsletter!'
      });
    }

    const newSub = new Newsletter({ email });
    await newSub.save();

    return res.status(201).json({
      success: true,
      message: 'Subscribed successfully! Thank you for joining our newsletter list.'
    });
  } catch (error) {
    console.error('Error subscribing to newsletter:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.'
    });
  }
});

module.exports = router;
