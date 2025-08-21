const Service = require('../models/Service');
const Project = require('../models/Project');
const Testimonial = require('../models/Testimonial');

const servicesData = [
  {
    name: 'Custom Web Development',
    slug: 'custom-web-development',
    description: 'Tailored web applications built with modern technologies to meet your specific business requirements.',
    longDescription: 'We specialize in creating custom web applications that are scalable, secure, and user-friendly. Our development process ensures that your application is built to your exact specifications while following industry best practices.',
    category: 'web-development',
    icon: 'fas fa-code',
    features: [
      {
        title: 'Responsive Design',
        description: 'Websites that work perfectly on all devices and screen sizes.',
        icon: 'fas fa-mobile-alt'
      },
      {
        title: 'SEO Optimized',
        description: 'Built with search engine optimization in mind to improve visibility.',
        icon: 'fas fa-search'
      },
      {
        title: 'Fast Performance',
        description: 'Optimized for speed and performance to provide the best user experience.',
        icon: 'fas fa-tachometer-alt'
      }
    ],
    technologies: ['React', 'Vue.js', 'Node.js', 'Python', 'PostgreSQL'],
    pricing: {
      startingPrice: 15000,
      currency: 'USD',
      pricingModel: 'project-based'
    },
    process: [
      {
        step: 1,
        title: 'Discovery & Planning',
        description: 'We start by understanding your business goals and requirements.',
        duration: '1-2 weeks'
      },
      {
        step: 2,
        title: 'Design & Prototyping',
        description: 'Create wireframes and prototypes to visualize the solution.',
        duration: '2-3 weeks'
      },
      {
        step: 3,
        title: 'Development',
        description: 'Build the application using modern technologies and best practices.',
        duration: '4-8 weeks'
      },
      {
        step: 4,
        title: 'Testing & Deployment',
        description: 'Thorough testing and seamless deployment to production.',
        duration: '1-2 weeks'
      }
    ],
    deliverables: [
      'Fully functional web application',
      'Source code and documentation',
      'Deployment guide',
      'Training and support'
    ],
    timeline: {
      minWeeks: 8,
      maxWeeks: 16
    },
    teamSize: {
      min: 2,
      max: 5
    },
    featured: true,
    order: 1
  },
  {
    name: 'Mobile App Development',
    slug: 'mobile-app-development',
    description: 'Native and cross-platform mobile applications that deliver exceptional user experiences.',
    longDescription: 'We develop high-quality mobile applications for iOS and Android platforms. Our apps are designed with user experience in mind and built to scale with your business growth.',
    category: 'mobile-development',
    icon: 'fas fa-mobile-alt',
    features: [
      {
        title: 'Cross-Platform',
        description: 'Develop once, deploy to both iOS and Android platforms.',
        icon: 'fas fa-layer-group'
      },
      {
        title: 'Native Performance',
        description: 'Optimized for performance and native platform features.',
        icon: 'fas fa-rocket'
      },
      {
        title: 'App Store Ready',
        description: 'Complete app store submission and optimization services.',
        icon: 'fas fa-store'
      }
    ],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase'],
    pricing: {
      startingPrice: 25000,
      currency: 'USD',
      pricingModel: 'project-based'
    },
    featured: true,
    order: 2
  },
  {
    name: 'Cloud Solutions',
    slug: 'cloud-solutions',
    description: 'Scalable cloud infrastructure and migration services to optimize your business operations.',
    longDescription: 'We help businesses migrate to the cloud and optimize their infrastructure for better performance, security, and cost-effectiveness.',
    category: 'cloud-solutions',
    icon: 'fas fa-cloud',
    features: [
      {
        title: 'Cloud Migration',
        description: 'Seamless migration of your existing infrastructure to the cloud.',
        icon: 'fas fa-exchange-alt'
      },
      {
        title: 'Scalable Architecture',
        description: 'Design and implement scalable cloud architectures.',
        icon: 'fas fa-expand-arrows-alt'
      },
      {
        title: 'Security & Compliance',
        description: 'Ensure your cloud infrastructure meets security standards.',
        icon: 'fas fa-shield-alt'
      }
    ],
    technologies: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes'],
    pricing: {
      startingPrice: 20000,
      currency: 'USD',
      pricingModel: 'project-based'
    },
    featured: true,
    order: 3
  },
  {
    name: 'Digital Consulting',
    slug: 'digital-consulting',
    description: 'Strategic technology consulting to help you make informed decisions about your digital transformation.',
    longDescription: 'Our consulting services help businesses understand their technology needs and develop strategies for digital transformation and growth.',
    category: 'consulting',
    icon: 'fas fa-chart-line',
    features: [
      {
        title: 'Technology Assessment',
        description: 'Comprehensive evaluation of your current technology stack.',
        icon: 'fas fa-clipboard-check'
      },
      {
        title: 'Strategy Development',
        description: 'Develop a roadmap for your digital transformation journey.',
        icon: 'fas fa-route'
      },
      {
        title: 'Implementation Support',
        description: 'Ongoing support during the implementation phase.',
        icon: 'fas fa-hands-helping'
      }
    ],
    technologies: ['Strategy', 'Architecture', 'Best Practices', 'Training'],
    pricing: {
      startingPrice: 5000,
      currency: 'USD',
      pricingModel: 'hourly'
    },
    featured: false,
    order: 4
  }
];

const projectsData = [
  {
    title: 'E-commerce Platform',
    description: 'A comprehensive e-commerce platform with advanced features including inventory management, payment processing, and analytics dashboard.',
    category: 'web-development',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
    client: 'RetailCorp',
    duration: '6 months',
    budget: '100k-250k',
    results: '300% increase in sales, 50% faster load times, improved user experience',
    imageUrl: 'https://via.placeholder.com/600x400/667eea/ffffff?text=E-commerce+Platform',
    projectUrl: 'https://example.com',
    featured: true,
    status: 'completed',
    startDate: new Date('2023-01-15'),
    endDate: new Date('2023-07-15'),
    teamSize: 4,
    challenges: ['Complex payment integration', 'High traffic handling', 'Mobile optimization'],
    solutions: ['Microservices architecture', 'CDN implementation', 'Progressive Web App'],
    metrics: {
      performance: '50% faster load times',
      userSatisfaction: '4.8/5 rating',
      businessImpact: '300% sales increase'
    }
  },
  {
    title: 'Mobile Banking App',
    description: 'Secure mobile banking application with biometric authentication and real-time transaction processing.',
    category: 'mobile-development',
    technologies: ['React Native', 'Node.js', 'PostgreSQL', 'Firebase'],
    client: 'BankTech',
    duration: '8 months',
    budget: 'over-250k',
    results: '1M+ active users, 99.9% uptime, enhanced security',
    imageUrl: 'https://via.placeholder.com/600x400/764ba2/ffffff?text=Mobile+Banking+App',
    featured: true,
    status: 'completed',
    startDate: new Date('2022-08-01'),
    endDate: new Date('2023-04-01'),
    teamSize: 6,
    challenges: ['Security compliance', 'Real-time processing', 'Cross-platform compatibility'],
    solutions: ['End-to-end encryption', 'WebSocket implementation', 'Native modules'],
    metrics: {
      performance: '99.9% uptime',
      userSatisfaction: '4.9/5 rating',
      businessImpact: '1M+ active users'
    }
  },
  {
    title: 'Cloud Migration Project',
    description: 'Successfully migrated legacy systems to cloud infrastructure, reducing costs and improving scalability.',
    category: 'cloud-solutions',
    technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
    client: 'EnterpriseCorp',
    duration: '4 months',
    budget: '50k-100k',
    results: '40% cost reduction, 5x performance improvement',
    imageUrl: 'https://via.placeholder.com/600x400/667eea/ffffff?text=Cloud+Migration',
    featured: false,
    status: 'completed',
    startDate: new Date('2023-03-01'),
    endDate: new Date('2023-07-01'),
    teamSize: 3,
    challenges: ['Legacy system compatibility', 'Data migration', 'Zero downtime requirement'],
    solutions: ['Containerization', 'Blue-green deployment', 'Automated migration scripts'],
    metrics: {
      performance: '5x performance boost',
      userSatisfaction: 'Improved reliability',
      businessImpact: '40% cost reduction'
    }
  }
];

const testimonialsData = [
  {
    clientName: 'Sarah Johnson',
    clientTitle: 'CEO',
    company: 'RetailCorp',
    content: 'TechCorp delivered an exceptional e-commerce platform that exceeded our expectations. The team was professional, responsive, and delivered on time. Our sales have increased by 300% since launch!',
    rating: 5,
    service: 'web-development',
    projectType: 'web-app',
    featured: true,
    approved: true,
    results: '300% sales increase',
    challenges: 'Complex payment integration and high traffic handling',
    solutions: 'Microservices architecture and CDN implementation',
    metrics: {
      performance: '50% faster load times',
      userSatisfaction: '4.8/5 rating',
      businessImpact: '300% sales increase'
    },
    verified: true,
    source: 'direct'
  },
  {
    clientName: 'Michael Chen',
    clientTitle: 'CTO',
    company: 'BankTech',
    content: 'The mobile banking app developed by TechCorp is outstanding. The security features are top-notch, and the user experience is seamless. We now have over 1 million active users!',
    rating: 5,
    service: 'mobile-development',
    projectType: 'mobile-app',
    featured: true,
    approved: true,
    results: '1M+ active users',
    challenges: 'Security compliance and real-time processing',
    solutions: 'End-to-end encryption and WebSocket implementation',
    metrics: {
      performance: '99.9% uptime',
      userSatisfaction: '4.9/5 rating',
      businessImpact: '1M+ active users'
    },
    verified: true,
    source: 'direct'
  },
  {
    clientName: 'David Rodriguez',
    clientTitle: 'IT Director',
    company: 'EnterpriseCorp',
    content: 'TechCorp helped us migrate our entire infrastructure to the cloud. The process was smooth, and we achieved significant cost savings while improving performance. Highly recommended!',
    rating: 5,
    service: 'cloud-solutions',
    projectType: 'consulting',
    featured: false,
    approved: true,
    results: '40% cost reduction',
    challenges: 'Legacy system compatibility and data migration',
    solutions: 'Containerization and blue-green deployment',
    metrics: {
      performance: '5x performance boost',
      userSatisfaction: 'Improved reliability',
      businessImpact: '40% cost reduction'
    },
    verified: true,
    source: 'direct'
  }
];

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Clear existing data
    await Service.deleteMany({});
    await Project.deleteMany({});
    await Testimonial.deleteMany({});

    console.log('🗑️  Cleared existing data');

    // Insert services
    const services = await Service.insertMany(servicesData);
    console.log(`✅ Inserted ${services.length} services`);

    // Insert projects
    const projects = await Project.insertMany(projectsData);
    console.log(`✅ Inserted ${projects.length} projects`);

    // Insert testimonials
    const testimonials = await Testimonial.insertMany(testimonialsData);
    console.log(`✅ Inserted ${testimonials.length} testimonials`);

    console.log('🎉 Database seeding completed successfully!');
    console.log(`📊 Summary:`);
    console.log(`   - Services: ${services.length}`);
    console.log(`   - Projects: ${projects.length}`);
    console.log(`   - Testimonials: ${testimonials.length}`);

  } catch (error) {
    console.error('❌ Database seeding failed:', error);
    throw error;
  }
};

module.exports = { seedDatabase, servicesData, projectsData, testimonialsData };
