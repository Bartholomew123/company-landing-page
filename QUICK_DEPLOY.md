# 🚀 Quick Deployment Checklist

## Step 1: Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `company-landing-page`
3. Make it **Public**
4. **Don't** initialize with README, .gitignore, or license
5. Click "Create repository"
6. Copy the repository URL (e.g., `https://github.com/yourusername/company-landing-page.git`)

## Step 2: Connect to GitHub
Run these commands in your terminal:
```bash
git remote add origin https://github.com/yourusername/company-landing-page.git
git push -u origin master
```

## Step 3: Deploy Frontend to Netlify
1. Go to https://netlify.com
2. Sign up/Login with GitHub
3. Click "New site from Git"
4. Choose GitHub → Select your repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Base directory**: (leave empty)
6. Click "Deploy site"
7. Wait for deployment to complete
8. Copy your Netlify URL (e.g., `https://your-site.netlify.app`)

## Step 4: Set up MongoDB Atlas
1. Go to https://mongodb.com/atlas
2. Create free account
3. Create new cluster (M0 Free)
4. Set up database access:
   - Create user with username/password
   - Give "Read and write to any database" permissions
5. Set up network access:
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
6. Get connection string:
   - Click "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your actual password

## Step 5: Deploy Backend to Render
1. Go to https://render.com
2. Sign up/Login with GitHub
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure service:
   - **Name**: `company-landing-page-backend`
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
6. Add environment variables:
   - `NODE_ENV`: `production`
   - `PORT`: `10000`
   - `MONGODB_URI`: (your MongoDB connection string from Step 4)
   - `JWT_SECRET`: (generate random string, e.g., `mysecretkey123`)
   - `EMAIL_HOST`: `smtp.gmail.com`
   - `EMAIL_PORT`: `587`
   - `EMAIL_USER`: (your email)
   - `EMAIL_PASS`: (your email app password)
   - `CORS_ORIGIN`: (your Netlify URL from Step 3)
7. Click "Create Web Service"
8. Wait for deployment and copy the URL (e.g., `https://your-backend.onrender.com`)

## Step 6: Update Frontend Environment
1. Go back to Netlify dashboard
2. Go to Site settings → Environment variables
3. Add variable:
   - **Key**: `VITE_API_URL`
   - **Value**: (your Render backend URL from Step 5)
4. Trigger a new deployment

## Step 7: Test Your Deployment
1. Visit your Netlify frontend URL
2. Test the contact form
3. Check that it connects to your backend
4. Verify emails are being sent

## 🎉 You're Live!
Your company landing page is now deployed and accessible worldwide!

## 📞 Need Help?
- Check the detailed `DEPLOYMENT_GUIDE.md` for troubleshooting
- Review `PROJECT_SUMMARY.md` for project overview
- Check the `README.md` files in both frontend and backend directories
