const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
    maxlength: [50, 'First name cannot be more than 50 characters']
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
    maxlength: [50, 'Last name cannot be more than 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please enter a valid email'
    ]
  },
  company: {
    type: String,
    trim: true,
    maxlength: [100, 'Company name cannot be more than 100 characters']
  },
  service: {
    type: String,
    enum: ['web-development', 'mobile-development', 'cloud-solutions', 'consulting', 'other'],
    default: 'other'
  },
  budget: {
    type: String,
    enum: ['under-25k', '25k-50k', '50k-100k', '100k-250k', 'over-250k']
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    trim: true,
    maxlength: [2000, 'Message cannot be more than 2000 characters']
  },
  newsletter: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['new', 'in-progress', 'contacted', 'closed'],
    default: 'new'
  },
  ipAddress: {
    type: String
  },
  userAgent: {
    type: String
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for full name
contactSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

// Index for better query performance
contactSchema.index({ email: 1, createdAt: -1 });
contactSchema.index({ status: 1, createdAt: -1 });

// Pre-save middleware to sanitize data
contactSchema.pre('save', function(next) {
  if (this.firstName) {
    this.firstName = this.firstName.trim();
  }
  if (this.lastName) {
    this.lastName = this.lastName.trim();
  }
  if (this.company) {
    this.company = this.company.trim();
  }
  if (this.message) {
    this.message = this.message.trim();
  }
  next();
});

module.exports = mongoose.model('Contact', contactSchema);
