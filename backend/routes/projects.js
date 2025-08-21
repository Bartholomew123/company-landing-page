const express = require('express');
const { body, validationResult } = require('express-validator');
const Project = require('../models/Project');
const router = express.Router();

// Validation middleware
const validateProject = [
  body('title')
    .trim()
    .isLength({ min: 5, max: 100 })
    .withMessage('Title must be between 5 and 100 characters'),
  body('description')
    .trim()
    .isLength({ min: 20, max: 1000 })
    .withMessage('Description must be between 20 and 1000 characters'),
  body('category')
    .isIn(['web-development', 'mobile-development', 'cloud-solutions', 'consulting', 'other'])
    .withMessage('Invalid category'),
  body('client')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Client name cannot be more than 100 characters'),
  body('budget')
    .optional()
    .isIn(['under-25k', '25k-50k', '50k-100k', '100k-250k', 'over-250k'])
    .withMessage('Invalid budget range'),
  body('status')
    .optional()
    .isIn(['completed', 'in-progress', 'on-hold'])
    .withMessage('Invalid status')
];

// @route   GET /api/projects
// @desc    Get all projects
// @access  Public
router.get('/', async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const category = req.query.category;
    const featured = req.query.featured;
    const status = req.query.status;

    const query = {};
    if (category) query.category = category;
    if (featured !== undefined) query.featured = featured === 'true';
    if (status) query.status = status;

    const projects = await Project.find(query)
      .sort({ featured: -1, createdAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit)
      .select('-__v');

    const total = await Project.countDocuments(query);

    res.json({
      status: 'success',
      data: {
        projects,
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

// @route   GET /api/projects/featured
// @desc    Get featured projects
// @access  Public
router.get('/featured', async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 6;
    
    const projects = await Project.find({ 
      featured: true, 
      status: 'completed' 
    })
      .sort({ createdAt: -1 })
      .limit(limit)
      .select('-__v');

    res.json({
      status: 'success',
      data: projects
    });

  } catch (error) {
    next(error);
  }
});

// @route   GET /api/projects/categories
// @desc    Get project categories with counts
// @access  Public
router.get('/categories', async (req, res, next) => {
  try {
    const categories = await Project.aggregate([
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

// @route   GET /api/projects/:id
// @desc    Get single project
// @access  Public
router.get('/:id', async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    
    if (!project) {
      return res.status(404).json({
        status: 'error',
        message: 'Project not found'
      });
    }

    res.json({
      status: 'success',
      data: project
    });

  } catch (error) {
    next(error);
  }
});

// @route   POST /api/projects
// @desc    Create new project
// @access  Private
router.post('/', validateProject, async (req, res, next) => {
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

    const project = new Project(req.body);
    await project.save();

    res.status(201).json({
      status: 'success',
      message: 'Project created successfully',
      data: project
    });

  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/projects/:id
// @desc    Update project
// @access  Private
router.put('/:id', validateProject, async (req, res, next) => {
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

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({
        status: 'error',
        message: 'Project not found'
      });
    }

    res.json({
      status: 'success',
      message: 'Project updated successfully',
      data: project
    });

  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/projects/:id
// @desc    Delete project
// @access  Private
router.delete('/:id', async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({
        status: 'error',
        message: 'Project not found'
      });
    }

    res.json({
      status: 'success',
      message: 'Project deleted successfully'
    });

  } catch (error) {
    next(error);
  }
});

// @route   PATCH /api/projects/:id/feature
// @desc    Toggle project featured status
// @access  Private
router.patch('/:id/feature', async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        status: 'error',
        message: 'Project not found'
      });
    }

    project.featured = !project.featured;
    await project.save();

    res.json({
      status: 'success',
      message: `Project ${project.featured ? 'featured' : 'unfeatured'} successfully`,
      data: project
    });

  } catch (error) {
    next(error);
  }
});

// @route   GET /api/projects/stats/summary
// @desc    Get project statistics
// @access  Private
router.get('/stats/summary', async (req, res, next) => {
  try {
    const totalProjects = await Project.countDocuments();
    const completedProjects = await Project.countDocuments({ status: 'completed' });
    const inProgressProjects = await Project.countDocuments({ status: 'in-progress' });
    const featuredProjects = await Project.countDocuments({ featured: true });

    // Get projects by category
    const categoryStats = await Project.aggregate([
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

    // Get projects by budget
    const budgetStats = await Project.aggregate([
      {
        $match: { budget: { $exists: true, $ne: null } }
      },
      {
        $group: {
          _id: '$budget',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    // Get projects by year (last 5 years)
    const yearlyStats = await Project.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(new Date().setFullYear(new Date().getFullYear() - 5))
          }
        }
      },
      {
        $group: {
          _id: { $year: '$createdAt' },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { '_id': 1 }
      }
    ]);

    res.json({
      status: 'success',
      data: {
        total: totalProjects,
        completed: completedProjects,
        inProgress: inProgressProjects,
        featured: featuredProjects,
        categoryStats,
        budgetStats,
        yearlyStats
      }
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;
