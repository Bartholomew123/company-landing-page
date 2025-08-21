<template>
  <div class="contact">
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <h1>Get In Touch</h1>
        <p>Ready to start your next project? Let's discuss how we can help bring your vision to life.</p>
      </div>
    </section>

    <!-- Contact Information -->
    <section class="section">
      <div class="container">
        <div class="contact-grid">
          <div class="contact-info">
            <h2 class="section-title text-left">Let's Start a Conversation</h2>
            <p class="mb-3">
              Whether you have a specific project in mind or just want to explore possibilities, we're here to help. 
              Our team of experts is ready to discuss your needs and provide tailored solutions.
            </p>
            
            <div class="contact-methods">
              <div class="contact-method">
                <div class="contact-icon">
                  <i class="fas fa-phone"></i>
                </div>
                <div class="contact-details">
                  <h3>Call Us</h3>
                  <p>+1 (555) 123-4567</p>
                  <small>Mon-Fri 9AM-6PM PST</small>
                </div>
              </div>
              
              <div class="contact-method">
                <div class="contact-icon">
                  <i class="fas fa-envelope"></i>
                </div>
                <div class="contact-details">
                  <h3>Email Us</h3>
                  <p>info@techcorp.com</p>
                  <small>We'll respond within 24 hours</small>
                </div>
              </div>
              
              <div class="contact-method">
                <div class="contact-icon">
                  <i class="fas fa-map-marker-alt"></i>
                </div>
                <div class="contact-details">
                  <h3>Visit Us</h3>
                  <p>123 Tech Street<br>Silicon Valley, CA 94025</p>
                  <small>Schedule a meeting</small>
                </div>
              </div>
            </div>
          </div>
          
          <div class="contact-form-container">
            <form @submit.prevent="submitForm" class="contact-form">
              <h3>Send us a Message</h3>
              
              <div class="form-row">
                <div class="form-group">
                  <label for="firstName">First Name *</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    v-model="form.firstName" 
                    required
                    placeholder="Enter your first name"
                  >
                </div>
                <div class="form-group">
                  <label for="lastName">Last Name *</label>
                  <input 
                    type="text" 
                    id="lastName" 
                    v-model="form.lastName" 
                    required
                    placeholder="Enter your last name"
                  >
                </div>
              </div>
              
              <div class="form-group">
                <label for="email">Email Address *</label>
                <input 
                  type="email" 
                  id="email" 
                  v-model="form.email" 
                  required
                  placeholder="Enter your email address"
                >
              </div>
              
              <div class="form-group">
                <label for="company">Company</label>
                <input 
                  type="text" 
                  id="company" 
                  v-model="form.company" 
                  placeholder="Enter your company name"
                >
              </div>
              
              <div class="form-group">
                <label for="service">Service Interest</label>
                <select id="service" v-model="form.service">
                  <option value="">Select a service</option>
                  <option value="web-development">Web Development</option>
                  <option value="mobile-development">Mobile Development</option>
                  <option value="cloud-solutions">Cloud Solutions</option>
                  <option value="consulting">Digital Consulting</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div class="form-group">
                <label for="budget">Project Budget</label>
                <select id="budget" v-model="form.budget">
                  <option value="">Select budget range</option>
                  <option value="under-25k">Under $25,000</option>
                  <option value="25k-50k">$25,000 - $50,000</option>
                  <option value="50k-100k">$50,000 - $100,000</option>
                  <option value="100k-250k">$100,000 - $250,000</option>
                  <option value="over-250k">Over $250,000</option>
                </select>
              </div>
              
              <div class="form-group">
                <label for="message">Project Details *</label>
                <textarea 
                  id="message" 
                  v-model="form.message" 
                  rows="5" 
                  required
                  placeholder="Tell us about your project, goals, and requirements..."
                ></textarea>
              </div>
              
              <div class="form-group">
                <label class="checkbox-label">
                  <input type="checkbox" v-model="form.newsletter">
                  <span class="checkmark"></span>
                  Subscribe to our newsletter for updates and insights
                </label>
              </div>
              
              <button type="submit" class="btn btn-submit" :disabled="isSubmitting">
                <span v-if="isSubmitting">Sending...</span>
                <span v-else>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- Office Locations -->
    <section class="section" style="background: #f8fafc;">
      <div class="container">
        <h2 class="section-title">Our Offices</h2>
        <p class="section-subtitle">Visit us at one of our locations worldwide</p>
        
        <div class="offices-grid">
          <div class="office-card">
            <div class="office-header">
              <i class="fas fa-building"></i>
              <h3>San Francisco</h3>
              <span class="office-type">Headquarters</span>
            </div>
            <div class="office-details">
              <p><i class="fas fa-map-marker-alt"></i> 123 Tech Street, Silicon Valley, CA 94025</p>
              <p><i class="fas fa-phone"></i> +1 (555) 123-4567</p>
              <p><i class="fas fa-envelope"></i> sf@techcorp.com</p>
            </div>
          </div>
          
          <div class="office-card">
            <div class="office-header">
              <i class="fas fa-building"></i>
              <h3>New York</h3>
              <span class="office-type">East Coast Hub</span>
            </div>
            <div class="office-details">
              <p><i class="fas fa-map-marker-alt"></i> 456 Innovation Ave, New York, NY 10001</p>
              <p><i class="fas fa-phone"></i> +1 (555) 987-6543</p>
              <p><i class="fas fa-envelope"></i> nyc@techcorp.com</p>
            </div>
          </div>
          
          <div class="office-card">
            <div class="office-header">
              <i class="fas fa-building"></i>
              <h3>London</h3>
              <span class="office-type">European Office</span>
            </div>
            <div class="office-details">
              <p><i class="fas fa-map-marker-alt"></i> 789 Tech Lane, London, UK SW1A 1AA</p>
              <p><i class="fas fa-phone"></i> +44 20 7123 4567</p>
              <p><i class="fas fa-envelope"></i> london@techcorp.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="section">
      <div class="container">
        <h2 class="section-title">Frequently Asked Questions</h2>
        <p class="section-subtitle">Quick answers to common questions</p>
        
        <div class="faq-grid">
          <div class="faq-item" v-for="(faq, index) in faqs" :key="index">
            <div class="faq-question" @click="toggleFaq(index)">
              <h3>{{ faq.question }}</h3>
              <i class="fas fa-chevron-down" :class="{ 'rotated': faq.isOpen }"></i>
            </div>
            <div class="faq-answer" :class="{ 'open': faq.isOpen }">
              <p>{{ faq.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import apiService from '../services/api.js';

export default {
  name: 'Contact',
  data() {
    return {
      form: {
        firstName: '',
        lastName: '',
        email: '',
        company: '',
        service: '',
        budget: '',
        message: '',
        newsletter: false
      },
      isSubmitting: false,
      faqs: [
        {
          question: 'What is your typical project timeline?',
          answer: 'Project timelines vary depending on complexity and scope. Simple websites typically take 4-6 weeks, while complex applications can take 3-6 months. We\'ll provide a detailed timeline during our initial consultation.',
          isOpen: false
        },
        {
          question: 'Do you provide ongoing support after project completion?',
          answer: 'Yes, we offer various support and maintenance packages to ensure your solution continues to perform optimally. This includes updates, security patches, and technical support.',
          isOpen: false
        },
        {
          question: 'What is your development process?',
          answer: 'We follow an agile methodology with regular client communication. Our process includes discovery, design, development, testing, and deployment phases with continuous feedback loops.',
          isOpen: false
        },
        {
          question: 'Do you work with startups and small businesses?',
          answer: 'Absolutely! We work with businesses of all sizes, from startups to Fortune 500 companies. We tailor our approach and solutions to meet your specific needs and budget.',
          isOpen: false
        },
        {
          question: 'What technologies do you specialize in?',
          answer: 'We work with modern technologies including React, Vue.js, Node.js, Python, AWS, and more. We choose the best technology stack based on your project requirements.',
          isOpen: false
        },
        {
          question: 'How do you handle project communication?',
          answer: 'We maintain regular communication through scheduled meetings, progress reports, and project management tools. You\'ll have a dedicated project manager as your main point of contact.',
          isOpen: false
        }
      ]
    }
  },
  methods: {
        async submitForm() {
      this.isSubmitting = true;
      
      try {
        const result = await apiService.submitContact(this.form);
        
        // Reset form
        this.form = {
          firstName: '',
          lastName: '',
          email: '',
          company: '',
          service: '',
          budget: '',
          message: '',
          newsletter: false
        };
        
        // Show success message
        alert('Thank you for your message! We\'ll get back to you within 24 hours.');
      } catch (error) {
        console.error('Form submission error:', error);
        alert('Sorry, there was an error submitting your message. Please try again.');
      } finally {
        this.isSubmitting = false;
      }
    },
    toggleFaq(index) {
      this.faqs[index].isOpen = !this.faqs[index].isOpen;
    }
  }
}
</script>

<style scoped>
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  margin-top: 3rem;
}

.contact-info {
  padding-right: 2rem;
}

.text-left {
  text-align: left;
}

.contact-methods {
  margin-top: 2rem;
}

.contact-method {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 2rem;
}

.contact-icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
  flex-shrink: 0;
}

.contact-details h3 {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
  color: #333;
}

.contact-details p {
  color: #666;
  margin-bottom: 0.25rem;
}

.contact-details small {
  color: #999;
  font-size: 0.875rem;
}

.contact-form-container {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.contact-form h3 {
  font-size: 1.5rem;
  margin-bottom: 2rem;
  color: #333;
  text-align: center;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #333;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 12px;
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
  background: white;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #667eea;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-weight: normal;
}

.checkbox-label input[type="checkbox"] {
  width: auto;
  margin-right: 0.5rem;
}

.btn-submit {
  width: 100%;
  padding: 14px;
  font-size: 1.1rem;
  margin-top: 1rem;
}

.btn-submit:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.offices-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
}

.office-card {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.office-card:hover {
  transform: translateY(-5px);
}

.office-header {
  text-align: center;
  margin-bottom: 1.5rem;
}

.office-header i {
  font-size: 2rem;
  color: #667eea;
  margin-bottom: 1rem;
}

.office-header h3 {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
  color: #333;
}

.office-type {
  background: #f0f4ff;
  color: #667eea;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 500;
}

.office-details p {
  color: #666;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.office-details i {
  color: #667eea;
  width: 16px;
}

.faq-grid {
  max-width: 800px;
  margin: 3rem auto 0;
}

.faq-item {
  background: white;
  border-radius: 12px;
  margin-bottom: 1rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.faq-question {
  padding: 1.5rem;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: background-color 0.3s ease;
}

.faq-question:hover {
  background-color: #f8fafc;
}

.faq-question h3 {
  font-size: 1.1rem;
  color: #333;
  margin: 0;
}

.faq-question i {
  color: #667eea;
  transition: transform 0.3s ease;
}

.faq-question i.rotated {
  transform: rotate(180deg);
}

.faq-answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;
}

.faq-answer.open {
  max-height: 200px;
}

.faq-answer p {
  padding: 0 1.5rem 1.5rem;
  color: #666;
  line-height: 1.6;
  margin: 0;
}

@media (max-width: 768px) {
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .contact-info {
    padding-right: 0;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .offices-grid {
    grid-template-columns: 1fr;
  }
}
</style>
