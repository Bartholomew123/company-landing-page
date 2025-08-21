# TechCorp - Company Landing Page

A modern, responsive company landing page built with Vue.js 3 and Vite. This project showcases a professional technology company website with beautiful animations, interactive components, and a mobile-first design.

## 🚀 Features

- **Modern Vue.js 3** - Built with the latest Vue.js framework
- **Responsive Design** - Mobile-first approach with beautiful layouts
- **Interactive Components** - Smooth animations and transitions
- **Contact Form** - Functional contact form with validation
- **FAQ Section** - Expandable FAQ with smooth animations
- **Scroll to Top** - Convenient navigation enhancement
- **Loading States** - Professional loading animations
- **SEO Optimized** - Meta tags and semantic HTML structure

## 📁 Project Structure

```
company-landing-page/
├── src/
│   ├── components/
│   │   ├── LoadingSpinner.vue
│   │   └── ScrollToTop.vue
│   ├── views/
│   │   ├── Home.vue
│   │   ├── About.vue
│   │   ├── Business.vue
│   │   └── Contact.vue
│   ├── router/
│   │   └── index.js
│   ├── assets/
│   │   └── main.css
│   ├── App.vue
│   └── main.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🛠️ Technologies Used

- **Vue.js 3** - Progressive JavaScript framework
- **Vue Router 4** - Official router for Vue.js
- **Vite** - Next generation frontend tooling
- **Font Awesome** - Icon library
- **Inter Font** - Modern typography
- **CSS3** - Advanced styling with animations

## 🎨 Design Features

- **Gradient Backgrounds** - Beautiful purple-blue gradients
- **Card-based Layout** - Modern card design with hover effects
- **Smooth Animations** - CSS animations and transitions
- **Interactive Elements** - Hover effects and micro-interactions
- **Typography** - Clean, readable font hierarchy
- **Color Scheme** - Professional purple and blue theme

## 📱 Pages

### Home Page
- Hero section with call-to-action
- Feature highlights
- Statistics showcase
- Service preview
- Testimonials
- Call-to-action section

### About Page
- Company story and history
- Mission and vision statements
- Core values
- Leadership team
- Awards and recognition

### Business Page
- Comprehensive service offerings
- Development process
- Technology stack
- Case studies and success stories
- Call-to-action

### Contact Page
- Contact information
- Interactive contact form
- Office locations
- FAQ section
- Multiple contact methods

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd company-landing-page
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🎯 Customization

### Colors
The main color scheme can be customized by modifying the CSS variables in `src/assets/main.css`:

```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --text-color: #333;
  --light-bg: #f8fafc;
}
```

### Content
- Update company information in the respective Vue components
- Modify contact details in `src/views/Contact.vue`
- Update office locations and team information
- Customize services and case studies

### Styling
- Main styles are in `src/assets/main.css`
- Component-specific styles are in each Vue component
- Responsive breakpoints are defined for mobile, tablet, and desktop

## 📦 Deployment

### Netlify
1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Configure custom domain if needed

### Vercel
1. Connect your repository to Vercel
2. Vercel will automatically detect the Vue.js project
3. Deploy with default settings

### GitHub Pages
1. Build the project: `npm run build`
2. Push the `dist` folder to a `gh-pages` branch
3. Configure GitHub Pages to serve from the `gh-pages` branch

## 🔧 Development

### Adding New Pages
1. Create a new Vue component in `src/views/`
2. Add the route in `src/router/index.js`
3. Update navigation in `src/App.vue`

### Adding New Components
1. Create the component in `src/components/`
2. Import and use in the desired view
3. Add component-specific styles

### Styling Guidelines
- Use CSS Grid and Flexbox for layouts
- Implement mobile-first responsive design
- Use consistent spacing and typography
- Maintain the established color scheme
- Add smooth transitions and animations

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support or questions, please contact:
- Email: info@techcorp.com
- Phone: +1 (555) 123-4567

---

Built with ❤️ using Vue.js and modern web technologies.
