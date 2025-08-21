# TechCorp Backend API

A robust Node.js backend API for the TechCorp company landing page, built with Express.js and MongoDB.

## 🚀 Features

- **RESTful API** - Complete CRUD operations for all resources
- **MongoDB Integration** - Mongoose ODM with advanced schemas
- **Input Validation** - Express-validator for request validation
- **Email Notifications** - Nodemailer for contact form emails
- **Security** - Helmet, CORS, rate limiting
- **Error Handling** - Comprehensive error handling middleware
- **Logging** - Morgan for HTTP request logging
- **Compression** - Response compression for better performance

## 📁 Project Structure

```
backend/
├── models/
│   ├── Contact.js
│   ├── Project.js
│   ├── Service.js
│   └── Testimonial.js
├── routes/
│   ├── contact.js
│   ├── projects.js
│   ├── services.js
│   └── testimonials.js
├── middleware/
│   └── errorHandler.js
├── utils/
│   └── email.js
├── seed/
│   ├── seed.js
│   └── seedData.js
├── server.js
├── package.json
└── README.md
```

## 🛠️ Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **Nodemailer** - Email sending
- **Express-validator** - Input validation
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger

## 📋 API Endpoints

### Contact Form
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all submissions (admin)
- `GET /api/contact/:id` - Get single submission
- `PATCH /api/contact/:id` - Update submission status
- `DELETE /api/contact/:id` - Delete submission
- `GET /api/contact/stats/summary` - Get statistics

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/featured` - Get featured projects
- `GET /api/projects/categories` - Get project categories
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create project (admin)
- `PUT /api/projects/:id` - Update project (admin)
- `DELETE /api/projects/:id` - Delete project (admin)
- `PATCH /api/projects/:id/feature` - Toggle featured status
- `GET /api/projects/stats/summary` - Get statistics

### Testimonials
- `GET /api/testimonials` - Get all testimonials
- `GET /api/testimonials/featured` - Get featured testimonials
- `GET /api/testimonials/stats` - Get statistics
- `GET /api/testimonials/:id` - Get single testimonial
- `POST /api/testimonials` - Create testimonial (admin)
- `PUT /api/testimonials/:id` - Update testimonial (admin)
- `DELETE /api/testimonials/:id` - Delete testimonial (admin)
- `PATCH /api/testimonials/:id/approve` - Approve testimonial
- `PATCH /api/testimonials/:id/feature` - Toggle featured status

### Services
- `GET /api/services` - Get all services
- `GET /api/services/featured` - Get featured services
- `GET /api/services/categories` - Get service categories
- `GET /api/services/:slug` - Get service by slug
- `POST /api/services` - Create service (admin)

### Health Check
- `GET /health` - API health status
- `GET /` - API information

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Clone the repository and navigate to backend:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create environment file:**
```bash
cp env.example .env
```

4. **Configure environment variables:**
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/techcorp
MONGODB_URI_PROD=mongodb+srv://username:password@cluster.mongodb.net/techcorp

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRE=30d

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

5. **Start the development server:**
```bash
npm run dev
```

6. **Seed the database (optional):**
```bash
npm run seed
```

The API will be available at `http://localhost:5000`

## 📦 Deployment

### Render (Free Hosting)

1. **Create a Render account** at [render.com](https://render.com)

2. **Create a new Web Service:**
   - Connect your GitHub repository
   - Set build command: `npm install`
   - Set start command: `npm start`
   - Set environment variables

3. **Configure environment variables in Render:**
   - `NODE_ENV=production`
   - `MONGODB_URI_PROD=your-mongodb-atlas-uri`
   - `JWT_SECRET=your-secret-key`
   - `EMAIL_HOST=smtp.gmail.com`
   - `EMAIL_PORT=587`
   - `EMAIL_USER=your-email@gmail.com`
   - `EMAIL_PASS=your-app-password`
   - `CORS_ORIGIN=https://your-frontend-domain.com`

4. **Deploy:**
   - Render will automatically deploy your application
   - Your API will be available at `https://your-app-name.onrender.com`

### MongoDB Atlas Setup

1. **Create MongoDB Atlas account** at [mongodb.com](https://mongodb.com)

2. **Create a new cluster** (free tier available)

3. **Get connection string:**
   - Go to Database Access
   - Create a new database user
   - Go to Network Access
   - Add your IP or allow all (0.0.0.0/0)
   - Copy the connection string

4. **Update environment variables:**
   - Replace `MONGODB_URI_PROD` with your Atlas connection string

### Alternative Free Hosting Options

- **Railway** - [railway.app](https://railway.app)
- **Cyclic** - [cyclic.sh](https://cyclic.sh)
- **Heroku** - [heroku.com](https://heroku.com) (limited free tier)

## 🔧 Development

### Running Tests
```bash
npm test
```

### Database Seeding
```bash
npm run seed
```

### API Documentation

The API follows RESTful conventions and returns JSON responses:

**Success Response:**
```json
{
  "status": "success",
  "data": {
    // response data
  }
}
```

**Error Response:**
```json
{
  "status": "error",
  "message": "Error description"
}
```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment | development |
| `MONGODB_URI` | Local MongoDB URI | mongodb://localhost:27017/techcorp |
| `MONGODB_URI_PROD` | Production MongoDB URI | - |
| `JWT_SECRET` | JWT secret key | - |
| `EMAIL_HOST` | SMTP host | smtp.gmail.com |
| `EMAIL_PORT` | SMTP port | 587 |
| `EMAIL_USER` | Email username | - |
| `EMAIL_PASS` | Email password | - |
| `CORS_ORIGIN` | CORS origin | http://localhost:3000 |

## 📊 Database Models

### Contact
- Contact form submissions
- Includes validation and email notifications
- Tracks IP address and user agent

### Project
- Portfolio projects and case studies
- Supports categories, technologies, and metrics
- Featured projects functionality

### Testimonial
- Client testimonials and reviews
- Rating system and approval workflow
- Featured testimonials functionality

### Service
- Service offerings and details
- Pricing information and process steps
- SEO-friendly slugs

## 🔒 Security Features

- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - Request throttling
- **Input Validation** - Request data validation
- **Error Handling** - Secure error responses
- **Compression** - Response compression

## 📈 Performance Features

- **Compression** - Gzip response compression
- **Database Indexing** - Optimized queries
- **Rate Limiting** - Prevents abuse
- **Caching Headers** - Browser caching
- **Connection Pooling** - Database optimization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Support

For support or questions, please contact:
- Email: info@techcorp.com
- Phone: +1 (555) 123-4567

---

Built with ❤️ using Node.js and modern web technologies.
