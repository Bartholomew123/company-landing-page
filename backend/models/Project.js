const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Project description is required'],
    trim: true,
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  category: {
    type: String,
    required: [true, 'Project category is required'],
    enum: ['web-development', 'mobile-development', 'cloud-solutions', 'consulting', 'other']
  },
  technologies: [{
    type: String,
    trim: true
  }],
  client: {
    type: String,
    trim: true,
    maxlength: [100, 'Client name cannot be more than 100 characters']
  },
  duration: {
    type: String,
    trim: true
  },
  budget: {
    type: String,
    enum: ['under-25k', '25k-50k', '50k-100k', '100k-250k', 'over-250k']
  },
  results: {
    type: String,
    trim: true,
    maxlength: [500, 'Results cannot be more than 500 characters']
  },
  imageUrl: {
    type: String,
    trim: true
  },
  projectUrl: {
    type: String,
    trim: true
  },
  githubUrl: {
    type: String,
    trim: true
  },
  featured: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['completed', 'in-progress', 'on-hold'],
    default: 'completed'
  },
  startDate: {
    type: Date
  },
  endDate: {
    type: Date
  },
  teamSize: {
    type: Number,
    min: [1, 'Team size must be at least 1']
  },
  challenges: [{
    type: String,
    trim: true
  }],
  solutions: [{
    type: String,
    trim: true
  }],
  metrics: {
    performance: {
      type: String,
      trim: true
    },
    userSatisfaction: {
      type: String,
      trim: true
    },
    businessImpact: {
      type: String,
      trim: true
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for project duration in months
projectSchema.virtual('durationInMonths').get(function() {
  if (this.startDate && this.endDate) {
    const diffTime = Math.abs(this.endDate - this.startDate);
    const diffMonths = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 30));
    return diffMonths;
  }
  return null;
});

// Indexes for better query performance
projectSchema.index({ category: 1, featured: 1 });
projectSchema.index({ status: 1, createdAt: -1 });
projectSchema.index({ featured: 1, createdAt: -1 });

// Pre-save middleware
projectSchema.pre('save', function(next) {
  if (this.title) {
    this.title = this.title.trim();
  }
  if (this.description) {
    this.description = this.description.trim();
  }
  if (this.client) {
    this.client = this.client.trim();
  }
  if (this.results) {
    this.results = this.results.trim();
  }
  next();
});

module.exports = mongoose.model('Project', projectSchema);
