const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  clientName: {
    type: String,
    required: [true, 'Client name is required'],
    trim: true,
    maxlength: [100, 'Client name cannot be more than 100 characters']
  },
  clientTitle: {
    type: String,
    required: [true, 'Client title is required'],
    trim: true,
    maxlength: [100, 'Client title cannot be more than 100 characters']
  },
  company: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true,
    maxlength: [100, 'Company name cannot be more than 100 characters']
  },
  content: {
    type: String,
    required: [true, 'Testimonial content is required'],
    trim: true,
    maxlength: [1000, 'Content cannot be more than 1000 characters']
  },
  rating: {
    type: Number,
    required: [true, 'Rating is required'],
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot be more than 5']
  },
  project: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project'
  },
  service: {
    type: String,
    enum: ['web-development', 'mobile-development', 'cloud-solutions', 'consulting', 'other']
  },
  featured: {
    type: Boolean,
    default: false
  },
  approved: {
    type: Boolean,
    default: false
  },
  clientImage: {
    type: String,
    trim: true
  },
  companyLogo: {
    type: String,
    trim: true
  },
  projectType: {
    type: String,
    enum: ['website', 'mobile-app', 'web-app', 'consulting', 'other']
  },
  duration: {
    type: String,
    trim: true
  },
  results: {
    type: String,
    trim: true,
    maxlength: [500, 'Results cannot be more than 500 characters']
  },
  challenges: {
    type: String,
    trim: true,
    maxlength: [500, 'Challenges cannot be more than 500 characters']
  },
  solutions: {
    type: String,
    trim: true,
    maxlength: [500, 'Solutions cannot be more than 500 characters']
  },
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
  },
  tags: [{
    type: String,
    trim: true
  }],
  verified: {
    type: Boolean,
    default: false
  },
  source: {
    type: String,
    enum: ['direct', 'google', 'linkedin', 'clutch', 'other'],
    default: 'direct'
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for full client info
testimonialSchema.virtual('clientInfo').get(function() {
  return `${this.clientName}, ${this.clientTitle} at ${this.company}`;
});

// Indexes for better query performance
testimonialSchema.index({ featured: 1, approved: 1 });
testimonialSchema.index({ rating: -1, createdAt: -1 });
testimonialSchema.index({ service: 1, approved: 1 });
testimonialSchema.index({ company: 1 });

// Pre-save middleware
testimonialSchema.pre('save', function(next) {
  if (this.clientName) {
    this.clientName = this.clientName.trim();
  }
  if (this.clientTitle) {
    this.clientTitle = this.clientTitle.trim();
  }
  if (this.company) {
    this.company = this.company.trim();
  }
  if (this.content) {
    this.content = this.content.trim();
  }
  if (this.results) {
    this.results = this.results.trim();
  }
  if (this.challenges) {
    this.challenges = this.challenges.trim();
  }
  if (this.solutions) {
    this.solutions = this.solutions.trim();
  }
  next();
});

// Static method to get average rating
testimonialSchema.statics.getAverageRating = async function() {
  const result = await this.aggregate([
    {
      $match: { approved: true }
    },
    {
      $group: {
        _id: null,
        averageRating: { $avg: '$rating' },
        totalTestimonials: { $sum: 1 }
      }
    }
  ]);
  
  return result.length > 0 ? result[0] : { averageRating: 0, totalTestimonials: 0 };
};

module.exports = mongoose.model('Testimonial', testimonialSchema);
