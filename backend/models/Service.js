const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Service name is required'],
    trim: true,
    maxlength: [100, 'Service name cannot be more than 100 characters']
  },
  slug: {
    type: String,
    required: [true, 'Service slug is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Service description is required'],
    trim: true,
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  longDescription: {
    type: String,
    trim: true,
    maxlength: [2000, 'Long description cannot be more than 2000 characters']
  },
  category: {
    type: String,
    required: [true, 'Service category is required'],
    enum: ['web-development', 'mobile-development', 'cloud-solutions', 'consulting', 'other']
  },
  icon: {
    type: String,
    trim: true
  },
  image: {
    type: String,
    trim: true
  },
  features: [{
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: [100, 'Feature title cannot be more than 100 characters']
    },
    description: {
      type: String,
      trim: true,
      maxlength: [300, 'Feature description cannot be more than 300 characters']
    },
    icon: {
      type: String,
      trim: true
    }
  }],
  technologies: [{
    type: String,
    trim: true
  }],
  pricing: {
    startingPrice: {
      type: Number,
      min: [0, 'Starting price cannot be negative']
    },
    currency: {
      type: String,
      default: 'USD',
      enum: ['USD', 'EUR', 'GBP']
    },
    pricingModel: {
      type: String,
      enum: ['fixed', 'hourly', 'monthly', 'project-based']
    }
  },
  process: [{
    step: {
      type: Number,
      required: true
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: [100, 'Step title cannot be more than 100 characters']
    },
    description: {
      type: String,
      trim: true,
      maxlength: [300, 'Step description cannot be more than 300 characters']
    },
    duration: {
      type: String,
      trim: true
    }
  }],
  deliverables: [{
    type: String,
    trim: true,
    maxlength: [200, 'Deliverable cannot be more than 200 characters']
  }],
  timeline: {
    minWeeks: {
      type: Number,
      min: [1, 'Minimum weeks must be at least 1']
    },
    maxWeeks: {
      type: Number,
      min: [1, 'Maximum weeks must be at least 1']
    }
  },
  teamSize: {
    min: {
      type: Number,
      min: [1, 'Minimum team size must be at least 1']
    },
    max: {
      type: Number,
      min: [1, 'Maximum team size must be at least 1']
    }
  },
  active: {
    type: Boolean,
    default: true
  },
  featured: {
    type: Boolean,
    default: false
  },
  order: {
    type: Number,
    default: 0
  },
  seo: {
    title: {
      type: String,
      trim: true,
      maxlength: [60, 'SEO title cannot be more than 60 characters']
    },
    description: {
      type: String,
      trim: true,
      maxlength: [160, 'SEO description cannot be more than 160 characters']
    },
    keywords: [{
      type: String,
      trim: true
    }]
  },
  faqs: [{
    question: {
      type: String,
      required: true,
      trim: true,
      maxlength: [200, 'Question cannot be more than 200 characters']
    },
    answer: {
      type: String,
      required: true,
      trim: true,
      maxlength: [500, 'Answer cannot be more than 500 characters']
    }
  }],
  caseStudies: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project'
  }],
  testimonials: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Testimonial'
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for timeline display
serviceSchema.virtual('timelineDisplay').get(function() {
  if (this.timeline && this.timeline.minWeeks && this.timeline.maxWeeks) {
    if (this.timeline.minWeeks === this.timeline.maxWeeks) {
      return `${this.timeline.minWeeks} week${this.timeline.minWeeks > 1 ? 's' : ''}`;
    }
    return `${this.timeline.minWeeks}-${this.timeline.maxWeeks} weeks`;
  }
  return null;
});

// Virtual for pricing display
serviceSchema.virtual('pricingDisplay').get(function() {
  if (this.pricing && this.pricing.startingPrice) {
    return `Starting from ${this.pricing.currency} ${this.pricing.startingPrice.toLocaleString()}`;
  }
  return 'Contact us for pricing';
});

// Indexes for better query performance
serviceSchema.index({ slug: 1 });
serviceSchema.index({ category: 1, active: 1 });
serviceSchema.index({ featured: 1, active: 1 });
serviceSchema.index({ order: 1, active: 1 });

// Pre-save middleware to generate slug if not provided
serviceSchema.pre('save', function(next) {
  if (!this.slug && this.name) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  
  if (this.name) {
    this.name = this.name.trim();
  }
  if (this.description) {
    this.description = this.description.trim();
  }
  if (this.longDescription) {
    this.longDescription = this.longDescription.trim();
  }
  next();
});

module.exports = mongoose.model('Service', serviceSchema);
