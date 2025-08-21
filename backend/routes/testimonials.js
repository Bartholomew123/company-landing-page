const express = require('express');
const { body, validationResult } = require('express-validator');
const Testimonial = require('../models/Testimonial');
const router = express.Router();

// Validation middleware
const validateTestimonial = [
  body('clientName')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Client name must be between 2 and 100 characters'),
  body('clientTitle')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Client title must be between 2 and 100 characters'),
  body('company')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Company name must be between 2 and 100 characters'),
  body('content')
    .trim()
    .isLength({ min: 20, max: 1000 })
    .withMessage('Content must be between 20 and 1000 characters'),
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5'),
  body('service')
    .optional()
    .isIn(['web-development', 'mobile-development', 'cloud-solutions', 'consulting', 'other'])
    .withMessage('Invalid service type'),
  body('projectType')
    .optional()
    .isIn(['website', 'mobile-app', 'web-app', 'consulting', 'other'])
    .withMessage('Invalid project type')
];

// @route   GET /api/testimonials
// @desc    Get all testimonials
// @access  Public
router.get('/', async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const service = req.query.service;
    const featured = req.query.featured;
    const approved = req.query.approved;

    const query = {};
    if (service) query.service = service;
    if (featured !== undefined) query.featured = featured === 'true';
    if (approved !== undefined) query.approved = approved === 'true';

    const testimonials = await Testimonial.find(query)
      .populate('project', 'title category')
      .sort({ featured: -1, rating: -1, createdAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit)
      .select('-__v');

    const total = await Testimonial.countDocuments(query);

    res.json({
      status: 'success',
      data: {
        testimonials,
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

// @route   GET /api/testimonials/featured
// @desc    Get featured testimonials
// @access  Public
router.get('/featured', async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 6;
    
    const testimonials = await Testimonial.find({ 
      featured: true, 
      approved: true 
    })
      .populate('project', 'title category')
      .sort({ rating: -1, createdAt: -1 })
      .limit(limit)
      .select('-__v');

    res.json({
      status: 'success',
      data: testimonials
    });

  } catch (error) {
    next(error);
  }
});

// @route   GET /api/testimonials/stats
// @desc    Get testimonial statistics
// @access  Public
router.get('/stats', async (req, res, next) => {
  try {
    const stats = await Testimonial.getAverageRating();
    
    // Get rating distribution
    const ratingDistribution = await Testimonial.aggregate([
      {
        $match: { approved: true }
      },
      {
        $group: {
          _id: '$rating',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { '_id': 1 }
      }
    ]);

    // Get testimonials by service
    const serviceStats = await Testimonial.aggregate([
      {
        $match: { approved: true }
      },
      {
        $group: {
          _id: '$service',
          count: { $sum: 1 },
          avgRating: { $avg: '$rating' }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    res.json({
      status: 'success',
      data: {
        ...stats,
        ratingDistribution,
        serviceStats
      }
    });

  } catch (error) {
    next(error);
  }
});

// @route   GET /api/testimonials/:id
// @desc    Get single testimonial
// @access  Public
router.get('/:id', async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id)
      .populate('project', 'title category description');
    
    if (!testimonial) {
      return res.status(404).json({
        status: 'error',
        message: 'Testimonial not found'
      });
    }

    res.json({
      status: 'success',
      data: testimonial
    });

  } catch (error) {
    next(error);
  }
});

// @route   POST /api/testimonials
// @desc    Create new testimonial
// @access  Private
router.post('/', validateTestimonial, async (req, res, next) => {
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

    const testimonial = new Testimonial(req.body);
    await testimonial.save();

    res.status(201).json({
      status: 'success',
      message: 'Testimonial created successfully',
      data: testimonial
    });

  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/testimonials/:id
// @desc    Update testimonial
// @access  Private
router.put('/:id', validateTestimonial, async (req, res, next) => {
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

    const testimonial = await Testimonial.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!testimonial) {
      return res.status(404).json({
        status: 'error',
        message: 'Testimonial not found'
      });
    }

    res.json({
      status: 'success',
      message: 'Testimonial updated successfully',
      data: testimonial
    });

  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/testimonials/:id
// @desc    Delete testimonial
// @access  Private
router.delete('/:id', async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);

    if (!testimonial) {
      return res.status(404).json({
        status: 'error',
        message: 'Testimonial not found'
      });
    }

    res.json({
      status: 'success',
      message: 'Testimonial deleted successfully'
    });

  } catch (error) {
    next(error);
  }
});

// @route   PATCH /api/testimonials/:id/approve
// @desc    Approve testimonial
// @access  Private
router.patch('/:id/approve', async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);

    if (!testimonial) {
      return res.status(404).json({
        status: 'error',
        message: 'Testimonial not found'
      });
    }

    testimonial.approved = !testimonial.approved;
    await testimonial.save();

    res.json({
      status: 'success',
      message: `Testimonial ${testimonial.approved ? 'approved' : 'unapproved'} successfully`,
      data: testimonial
    });

  } catch (error) {
    next(error);
  }
});

// @route   PATCH /api/testimonials/:id/feature
// @desc    Toggle testimonial featured status
// @access  Private
router.patch('/:id/feature', async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);

    if (!testimonial) {
      return res.status(404).json({
        status: 'error',
        message: 'Testimonial not found'
      });
    }

    testimonial.featured = !testimonial.featured;
    await testimonial.save();

    res.json({
      status: 'success',
      message: `Testimonial ${testimonial.featured ? 'featured' : 'unfeatured'} successfully`,
      data: testimonial
    });

  } catch (error) {
    next(error);
  }
});

// @route   GET /api/testimonials/stats/summary
// @desc    Get detailed testimonial statistics
// @access  Private
router.get('/stats/summary', async (req, res, next) => {
  try {
    const totalTestimonials = await Testimonial.countDocuments();
    const approvedTestimonials = await Testimonial.countDocuments({ approved: true });
    const featuredTestimonials = await Testimonial.countDocuments({ featured: true });
    const pendingTestimonials = await Testimonial.countDocuments({ approved: false });

    // Get testimonials by service
    const serviceStats = await Testimonial.aggregate([
      {
        $group: {
          _id: '$service',
          count: { $sum: 1 },
          avgRating: { $avg: '$rating' }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    // Get testimonials by month (last 12 months)
    const monthlyStats = await Testimonial.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(new Date().setMonth(new Date().getMonth() - 12))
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

    // Get top rated testimonials
    const topRated = await Testimonial.find({ approved: true })
      .sort({ rating: -1, createdAt: -1 })
      .limit(5)
      .select('clientName company rating content');

    res.json({
      status: 'success',
      data: {
        total: totalTestimonials,
        approved: approvedTestimonials,
        featured: featuredTestimonials,
        pending: pendingTestimonials,
        serviceStats,
        monthlyStats,
        topRated
      }
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;
