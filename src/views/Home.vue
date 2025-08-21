<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <h1>Innovative Solutions for Tomorrow</h1>
        <p>We help businesses transform their digital presence with cutting-edge technology solutions that drive growth and success.</p>
        <div class="hero-buttons">
          <router-link to="/business" class="btn">Explore Our Services</router-link>
          <router-link to="/contact" class="btn btn-secondary">Get Started</router-link>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="section features">
      <div class="container">
        <h2 class="section-title">Why Choose TechCorp?</h2>
        <p class="section-subtitle">We deliver exceptional results through innovation, expertise, and dedication to your success.</p>
        
        <div class="grid grid-3">
          <div class="card service-card">
            <i class="fas fa-rocket"></i>
            <h3>Fast Delivery</h3>
            <p>We deliver projects on time, every time. Our agile methodology ensures quick turnaround without compromising quality.</p>
          </div>
          
          <div class="card service-card">
            <i class="fas fa-shield-alt"></i>
            <h3>Secure & Reliable</h3>
            <p>Your data and applications are protected with enterprise-grade security measures and 99.9% uptime guarantee.</p>
          </div>
          
          <div class="card service-card">
            <i class="fas fa-users"></i>
            <h3>Expert Team</h3>
            <p>Our team of certified professionals brings years of experience and deep technical expertise to every project.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="section stats">
      <div class="container">
        <div class="grid grid-4">
          <div class="stat-item">
            <div class="stat-number">500+</div>
            <div class="stat-label">Happy Clients</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">1000+</div>
            <div class="stat-label">Projects Completed</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">50+</div>
            <div class="stat-label">Team Members</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">10+</div>
            <div class="stat-label">Years Experience</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Preview -->
    <section class="section">
      <div class="container">
        <h2 class="section-title">Our Core Services</h2>
        <p class="section-subtitle">Comprehensive solutions tailored to meet your business needs and drive digital transformation.</p>
        
        <div class="grid grid-2">
          <div class="card">
            <i class="fas fa-code" style="font-size: 3rem; color: #667eea; margin-bottom: 1rem;"></i>
            <h3>Web Development</h3>
            <p>Custom web applications built with modern technologies. From simple websites to complex enterprise solutions, we create scalable and maintainable code that grows with your business.</p>
            <ul style="margin-top: 1rem; padding-left: 1.5rem;">
              <li>React, Vue.js, Angular</li>
              <li>Node.js, Python, PHP</li>
              <li>Responsive Design</li>
              <li>SEO Optimization</li>
            </ul>
          </div>
          
          <div class="card">
            <i class="fas fa-mobile-alt" style="font-size: 3rem; color: #667eea; margin-bottom: 1rem;"></i>
            <h3>Mobile Development</h3>
            <p>Native and cross-platform mobile applications that provide exceptional user experiences. We build apps that users love and businesses rely on.</p>
            <ul style="margin-top: 1rem; padding-left: 1.5rem;">
              <li>iOS & Android Development</li>
              <li>React Native, Flutter</li>
              <li>App Store Optimization</li>
              <li>Push Notifications</li>
            </ul>
          </div>
          
          <div class="card">
            <i class="fas fa-cloud" style="font-size: 3rem; color: #667eea; margin-bottom: 1rem;"></i>
            <h3>Cloud Solutions</h3>
            <p>Scalable cloud infrastructure and services that help you reduce costs, improve performance, and enhance security. We help you migrate and optimize your cloud presence.</p>
            <ul style="margin-top: 1rem; padding-left: 1.5rem;">
              <li>AWS, Azure, Google Cloud</li>
              <li>Serverless Architecture</li>
              <li>DevOps & CI/CD</li>
              <li>Monitoring & Analytics</li>
            </ul>
          </div>
          
          <div class="card">
            <i class="fas fa-chart-line" style="font-size: 3rem; color: #667eea; margin-bottom: 1rem;"></i>
            <h3>Digital Consulting</h3>
            <p>Strategic guidance to help you navigate digital transformation. We analyze your business needs and provide actionable recommendations for growth.</p>
            <ul style="margin-top: 1rem; padding-left: 1.5rem;">
              <li>Technology Strategy</li>
              <li>Digital Transformation</li>
              <li>Process Optimization</li>
              <li>Performance Analysis</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="section testimonial">
      <div class="container">
        <h2 class="section-title">What Our Clients Say</h2>
        <div class="testimonial-card">
          <p class="testimonial-text">
            "TechCorp transformed our business with their innovative web solution. The team was professional, responsive, and delivered beyond our expectations. Our online presence has never been stronger."
          </p>
          <div class="testimonial-author">
            <strong>Sarah Johnson</strong><br>
            <small>CEO, Digital Innovations Inc.</small>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section" style="background: #f8fafc;">
      <div class="container text-center">
        <h2 class="section-title">Ready to Get Started?</h2>
        <p class="section-subtitle">Let's discuss how we can help transform your business with innovative technology solutions.</p>
        <router-link to="/contact" class="btn">Contact Us Today</router-link>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Home'
}
</script>

<style scoped>
.hero-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

@media (max-width: 768px) {
  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }
}
</style>
