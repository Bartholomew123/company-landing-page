# TechCorp Deployment Guide

This guide will help you deploy both the frontend and backend to free hosting services.

## 🚀 Quick Deployment Overview

1. **Frontend**: Deploy to Netlify (Free)
2. **Backend**: Deploy to Render (Free)
3. **Database**: MongoDB Atlas (Free Tier)

## 📋 Prerequisites

- GitHub account
- Netlify account (free)
- Render account (free)
- MongoDB Atlas account (free)

## 🎯 Step 1: Frontend Deployment (Netlify)

### Option A: Deploy from GitHub

1. **Push your code to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/techcorp-landing.git
git push -u origin main
```

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/Login with GitHub
   - Click "New site from Git"
   - Choose your repository
   - Set build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

3. **Configure environment variables (optional):**
   - Go to Site settings > Environment variables
   - Add `VITE_API_URL=https://your-backend-url.onrender.com`

### Option B: Manual Deploy

1. **Build the project:**
```bash
npm run build
```

2. **Drag and drop the `dist` folder to Netlify**

## 🎯 Step 2: Database Setup (MongoDB Atlas)

1. **Create MongoDB Atlas account:**
   - Go to [mongodb.com](https://mongodb.com)
   - Sign up for free account
   - Choose "Free" tier (M0)

2. **Create a cluster:**
   - Choose cloud provider (AWS/Google Cloud/Azure)
   - Choose region (closest to you)
   - Click "Create"

3. **Set up database access:**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Username: `techcorp`
   - Password: `techcorp123` (or your own)
   - Role: "Read and write to any database"
   - Click "Add User"

4. **Set up network access:**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Click "Confirm"

5. **Get connection string:**
   - Go to "Database"
   - Click "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password

## 🎯 Step 3: Backend Deployment (Render)

1. **Create Render account:**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub

2. **Create new Web Service:**
   - Click "New +"
   - Select "Web Service"
   - Connect your GitHub repository
   - Choose the repository

3. **Configure the service:**
   - **Name**: `techcorp-backend`
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

4. **Set environment variables:**
   - Click "Environment"
   - Add the following variables:

```
NODE_ENV=production
MONGODB_URI_PROD=mongodb+srv://techcorp:yourpassword@cluster0.mongodb.net/techcorp
JWT_SECRET=your-super-secret-jwt-key-here
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
CORS_ORIGIN=https://your-frontend-domain.netlify.app
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

5. **Deploy:**
   - Click "Create Web Service"
   - Render will automatically deploy your application
   - Your API will be available at `https://techcorp-backend.onrender.com`

## 🎯 Step 4: Update Frontend API URL

1. **Update the frontend to use the deployed backend:**
   - Go to your Netlify site settings
   - Add environment variable:
     - Key: `VITE_API_URL`
     - Value: `https://techcorp-backend.onrender.com`

2. **Redeploy frontend:**
   - Trigger a new deployment in Netlify

## 🎯 Step 5: Test the Deployment

1. **Test the backend API:**
   - Visit: `https://techcorp-backend.onrender.com/health`
   - Should return: `{"status":"success","message":"TechCorp API is running"}`

2. **Test the frontend:**
   - Visit your Netlify URL
   - Test the contact form
   - Check if it connects to the backend

## 🔧 Alternative Free Hosting Options

### Frontend Alternatives:
- **Vercel**: [vercel.com](https://vercel.com)
- **GitHub Pages**: Free with GitHub
- **Firebase Hosting**: [firebase.google.com](https://firebase.google.com)

### Backend Alternatives:
- **Railway**: [railway.app](https://railway.app)
- **Cyclic**: [cyclic.sh](https://cyclic.sh)
- **Heroku**: [heroku.com](https://heroku.com) (limited free tier)

### Database Alternatives:
- **MongoDB Atlas**: Free tier (512MB)
- **PlanetScale**: [planetscale.com](https://planetscale.com) (MySQL)
- **Supabase**: [supabase.com](https://supabase.com) (PostgreSQL)

## 🚨 Important Notes

### Free Tier Limitations:

**Render:**
- 750 hours/month free
- Sleeps after 15 minutes of inactivity
- Cold start takes 30-60 seconds

**Netlify:**
- 100GB bandwidth/month
- 300 build minutes/month
- Custom domains included

**MongoDB Atlas:**
- 512MB storage
- Shared clusters
- 500 connections

### Performance Optimization:

1. **Enable Render's "Always On" feature** (paid)
2. **Use CDN for static assets**
3. **Implement caching strategies**
4. **Optimize database queries**

## 🔍 Troubleshooting

### Common Issues:

1. **Backend not connecting to database:**
   - Check MongoDB Atlas network access
   - Verify connection string
   - Check environment variables

2. **CORS errors:**
   - Update `CORS_ORIGIN` in backend environment
   - Ensure frontend URL is correct

3. **Build failures:**
   - Check Node.js version compatibility
   - Verify all dependencies are in package.json
   - Check build logs in deployment platform

4. **Environment variables not working:**
   - Restart the service after adding variables
   - Check variable names (case-sensitive)
   - Verify no extra spaces

### Debug Commands:

```bash
# Test backend locally
cd backend
npm install
npm start

# Test frontend locally
npm install
npm run dev

# Check API health
curl https://your-backend-url.onrender.com/health
```

## 📊 Monitoring

### Free Monitoring Tools:
- **UptimeRobot**: Monitor uptime
- **Google Analytics**: Track visitors
- **MongoDB Atlas**: Database monitoring
- **Render**: Built-in logs and metrics

## 🔒 Security Considerations

1. **Environment Variables:**
   - Never commit `.env` files
   - Use strong JWT secrets
   - Rotate passwords regularly

2. **CORS Configuration:**
   - Only allow necessary origins
   - Don't use `*` in production

3. **Rate Limiting:**
   - Implement proper rate limiting
   - Monitor for abuse

4. **Database Security:**
   - Use strong passwords
   - Enable network access restrictions
   - Regular backups

## 📈 Scaling Considerations

When you outgrow free tiers:

1. **Upgrade Render plan** for better performance
2. **Use MongoDB Atlas paid tier** for more storage
3. **Implement CDN** for better global performance
4. **Add caching layer** (Redis)
5. **Consider serverless functions** for specific features

## 🎉 Success!

Once deployed, you'll have:
- ✅ Frontend: `https://your-app.netlify.app`
- ✅ Backend: `https://techcorp-backend.onrender.com`
- ✅ Database: MongoDB Atlas (free tier)
- ✅ Contact form working with email notifications
- ✅ Full CRUD API for content management

Your TechCorp landing page is now live and fully functional! 🚀
