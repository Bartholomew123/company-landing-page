const express = require('express');
const { body, validationResult } = require('express-validator');
const Service = require('../models/Service');
const router = express.Router();

// Validation middleware
const validateService = [
  body('name')
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Service name must be between 3 and 100 characters'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 500 })
    .withMessage('Description must be between 10 and 500 characters'),
  body('category')
    .isIn(['web-development', 'mobile-development', 'cloud-solutions', 'consulting', 'other'])
    .withMessage('Invalid category')
];

// @route   GET /api/services
// @desc    Get all services
// @access  Public
router.get('/', async (req, res, next) => {
  try {
    const category = req.query.category;
    const featured = req.query.featured;
    const active = req.query.active;

    const query = {};
    if (category) query.category = category;
    if (featured !== undefined) query.featured = featured === 'true';
    if (active !== undefined) query.active = active === 'true';

    const services = await Service.find(query)
      .sort({ order: 1, name: 1 })
      .select('-__v');

    res.json({
      status: 'success',
      data: services
    });

  } catch (error) {
    next(error);
  }
});

// @route   GET /api/services/featured
// @desc    Get featured services
// @access  Public
router.get('/featured', async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 4;
    
    const services = await Service.find({ 
      featured: true, 
      active: true 
    })
      .sort({ order: 1, name: 1 })
      .limit(limit)
      .select('-__v');

    res.json({
      status: 'success',
      data: services
    });

  } catch (error) {
    next(error);
  }
});

// @route   GET /api/services/categories
// @desc    Get service categories with counts
// @access  Public
router.get('/categories', async (req, res, next) => {
  try {
    const categories = await Service.aggregate([
      {
        $match: { active: true }
      },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    res.json({
      status: 'success',
      data: categories
    });

  } catch (error) {
    next(error);
  }
});

// @route   GET /api/services/:slug
// @desc    Get single service by slug
// @access  Public
router.get('/:slug', async (req, res, next) => {
  try {
    const service = await Service.findOne({ 
      slug: req.params.slug,
      active: true 
    });
    
    if (!service) {
      return res.status(404).json({
        status: 'error',
        message: 'Service not found'
      });
    }

    res.json({
      status: 'success',
      data: service
    });

  } catch (error) {
    next(error);
  }
});

// @route   POST /api/services
// @desc    Create new service
// @access  Private
router.post('/', validateService, async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const service = new Service(req.body);
    await service.save();

    res.status(201).json({
      status: 'success',
      message: 'Service created successfully',
      data: service
    });

  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/services/:id
// @desc    Update service
// @access  Private
router.put('/:id', validateService, async (req, res, next) => {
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

    const service = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!service) {
      return res.status(404).json({
        status: 'error',
        message: 'Service not found'
      });
    }

    res.json({
      status: 'success',
      message: 'Service updated successfully',
      data: service
    });

  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/services/:id
// @desc    Delete service
// @access  Private
router.delete('/:id', async (req, res, next) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);

    if (!service) {
      return res.status(404).json({
        status: 'error',
        message: 'Service not found'
      });
    }

    res.json({
      status: 'success',
      message: 'Service deleted successfully'
    });

  } catch (error) {
    next(error);
  }
});

// @route   PATCH /api/services/:id/feature
// @desc    Toggle service featured status
// @access  Private
router.patch('/:id/feature', async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        status: 'error',
        message: 'Service not found'
      });
    }

    service.featured = !service.featured;
    await service.save();

    res.json({
      status: 'success',
      message: `Service ${service.featured ? 'featured' : 'unfeatured'} successfully`,
      data: service
    });

  } catch (error) {
    next(error);
  }
});

// @route   PATCH /api/services/:id/activate
// @desc    Toggle service active status
// @access  Private
router.patch('/:id/activate', async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        status: 'error',
        message: 'Service not found'
      });
    }

    service.active = !service.active;
    await service.save();

    res.json({
      status: 'success',
      message: `Service ${service.active ? 'activated' : 'deactivated'} successfully`,
      data: service
    });

  } catch (error) {
    next(error);
  }
});

// @route   GET /api/services/stats/summary
// @desc    Get service statistics
// @access  Private
router.get('/stats/summary', async (req, res, next) => {
  try {
    const totalServices = await Service.countDocuments();
    const activeServices = await Service.countDocuments({ active: true });
    const featuredServices = await Service.countDocuments({ featured: true });
    const inactiveServices = await Service.countDocuments({ active: false });

    // Get services by category
    const categoryStats = await Service.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          activeCount: {
            $sum: { $cond: ['$active', 1, 0] }
          },
          featuredCount: {
            $sum: { $cond: ['$featured', 1, 0] }
          }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    // Get services by pricing model
    const pricingStats = await Service.aggregate([
      {
        $match: { 'pricing.pricingModel': { $exists: true, $ne: null } }
      },
      {
        $group: {
          _id: '$pricing.pricingModel',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    // Get average pricing by category
    const avgPricingByCategory = await Service.aggregate([
      {
        $match: { 
          'pricing.startingPrice': { $exists: true, $ne: null },
          active: true
        }
      },
      {
        $group: {
          _id: '$category',
          avgStartingPrice: { $avg: '$pricing.startingPrice' },
          minStartingPrice: { $min: '$pricing.startingPrice' },
          maxStartingPrice: { $max: '$pricing.startingPrice' },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { avgStartingPrice: -1 }
      }
    ]);

    res.json({
      status: 'success',
      data: {
        total: totalServices,
        active: activeServices,
        featured: featuredServices,
        inactive: inactiveServices,
        categoryStats,
        pricingStats,
        avgPricingByCategory
      }
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;
