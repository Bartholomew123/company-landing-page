const express = require('express');
const { body, validationResult } = require('express-validator');
const Contact = require('../models/Contact');
const sendEmail = require('../utils/email');
const router = express.Router();

// Validation middleware
const validateContact = [
  body('firstName')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('First name must be between 2 and 50 characters'),
  body('lastName')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Last name must be between 2 and 50 characters'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  body('message')
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('Message must be between 10 and 2000 characters'),
  body('service')
    .optional()
    .isIn(['web-development', 'mobile-development', 'cloud-solutions', 'consulting', 'other'])
    .withMessage('Invalid service type'),
  body('budget')
    .optional()
    .isIn(['under-25k', '25k-50k', '50k-100k', '100k-250k', 'over-250k'])
    .withMessage('Invalid budget range')
];

// @route   POST /api/contact
// @desc    Submit contact form
// @access  Public
router.post('/', validateContact, async (req, res, next) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const {
      firstName,
      lastName,
      email,
      company,
      service,
      budget,
      message,
      newsletter
    } = req.body;

    // Create contact submission
    const contact = new Contact({
      firstName,
      lastName,
      email,
      company,
      service,
      budget,
      message,
      newsletter,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    await contact.save();

    // Send email notification
    try {
      const emailData = {
        to: process.env.EMAIL_USER,
        subject: `New Contact Form Submission - ${firstName} ${lastName}`,
        template: 'contact-notification',
        context: {
          contact,
          fullName: `${firstName} ${lastName}`,
          service: service || 'Not specified',
          budget: budget || 'Not specified'
        }
      };

      await sendEmail(emailData);

      // Send confirmation email to user
      const confirmationEmail = {
        to: email,
        subject: 'Thank you for contacting TechCorp',
        template: 'contact-confirmation',
        context: {
          firstName,
          fullName: `${firstName} ${lastName}`,
          company: company || 'Not specified'
        }
      };

      await sendEmail(confirmationEmail);
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      // Don't fail the request if email fails
    }

    res.status(201).json({
      status: 'success',
      message: 'Thank you for your message! We\'ll get back to you within 24 hours.',
      data: {
        id: contact._id,
        fullName: contact.fullName
      }
    });

  } catch (error) {
    next(error);
  }
});

// @route   GET /api/contact
// @desc    Get all contact submissions (admin only)
// @access  Private
router.get('/', async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const status = req.query.status;
    const service = req.query.service;

    const query = {};
    if (status) query.status = status;
    if (service) query.service = service;

    const contacts = await Contact.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit)
      .select('-__v');

    const total = await Contact.countDocuments(query);

    res.json({
      status: 'success',
      data: {
        contacts,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });

  } catch (error) {
    next(error);
  }
});

// @route   GET /api/contact/:id
// @desc    Get single contact submission
// @access  Private
router.get('/:id', async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id);
    
    if (!contact) {
      return res.status(404).json({
        status: 'error',
        message: 'Contact submission not found'
      });
    }

    res.json({
      status: 'success',
      data: contact
    });

  } catch (error) {
    next(error);
  }
});

// @route   PATCH /api/contact/:id
// @desc    Update contact submission status
// @access  Private
router.patch('/:id', async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!status || !['new', 'in-progress', 'contacted', 'closed'].includes(status)) {
      return res.status(400).json({
        status: 'error',
        message: 'Valid status is required'
      });
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!contact) {
      return res.status(404).json({
        status: 'error',
        message: 'Contact submission not found'
      });
    }

    res.json({
      status: 'success',
      message: 'Contact status updated successfully',
      data: contact
    });

  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/contact/:id
// @desc    Delete contact submission
// @access  Private
router.delete('/:id', async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.status(404).json({
        status: 'error',
        message: 'Contact submission not found'
      });
    }

    res.json({
      status: 'success',
      message: 'Contact submission deleted successfully'
    });

  } catch (error) {
    next(error);
  }
});

// @route   GET /api/contact/stats/summary
// @desc    Get contact form statistics
// @access  Private
router.get('/stats/summary', async (req, res, next) => {
  try {
    const totalSubmissions = await Contact.countDocuments();
    const newSubmissions = await Contact.countDocuments({ status: 'new' });
    const contactedSubmissions = await Contact.countDocuments({ status: 'contacted' });
    const closedSubmissions = await Contact.countDocuments({ status: 'closed' });

    // Get submissions by service
    const serviceStats = await Contact.aggregate([
      {
        $group: {
          _id: '$service',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    // Get submissions by month (last 6 months)
    const monthlyStats = await Contact.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(new Date().setMonth(new Date().getMonth() - 6))
          }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 }
      }
    ]);

    res.json({
      status: 'success',
      data: {
        total: totalSubmissions,
        new: newSubmissions,
        contacted: contactedSubmissions,
        closed: closedSubmissions,
        serviceStats,
        monthlyStats
      }
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;
