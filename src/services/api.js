const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Contact API
  async submitContact(formData) {
    return this.request('/api/contact', {
      method: 'POST',
      body: JSON.stringify(formData),
    });
  }

  // Projects API
  async getProjects(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/api/projects${queryString ? `?${queryString}` : ''}`);
  }

  async getFeaturedProjects(limit = 6) {
    return this.request(`/api/projects/featured?limit=${limit}`);
  }

  async getProject(id) {
    return this.request(`/api/projects/${id}`);
  }

  async getProjectCategories() {
    return this.request('/api/projects/categories');
  }

  // Testimonials API
  async getTestimonials(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/api/testimonials${queryString ? `?${queryString}` : ''}`);
  }

  async getFeaturedTestimonials(limit = 6) {
    return this.request(`/api/testimonials/featured?limit=${limit}`);
  }

  async getTestimonialStats() {
    return this.request('/api/testimonials/stats');
  }

  // Services API
  async getServices(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/api/services${queryString ? `?${queryString}` : ''}`);
  }

  async getFeaturedServices(limit = 4) {
    return this.request(`/api/services/featured?limit=${limit}`);
  }

  async getService(slug) {
    return this.request(`/api/services/${slug}`);
  }

  async getServiceCategories() {
    return this.request('/api/services/categories');
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }
}

export default new ApiService();
