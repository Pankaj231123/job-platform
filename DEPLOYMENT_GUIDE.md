# Job Platform - Free Deployment Guide

This guide shows how to deploy your Job Platform application for free with live links.

## 🚀 Deployment Architecture

```
Frontend (Vercel) → Backend (Render) → Database (MongoDB Atlas)
     ↓                    ↓                    ↓
  Next.js            Express.js          MongoDB Cloud
 (Free Tier)        (Free Tier)         (Free 512MB)
```

---

## **STEP 1: Setup MongoDB Cloud Database (5 minutes)**

### 1. Create MongoDB Atlas Account
- Go to: https://www.mongodb.com/cloud/atlas
- Click "Register"
- Use your email to sign up
- Verify email

### 2. Create Free Cluster
- Click "Build a Cluster"
- Choose "Free M0 Cluster"
- Select region closest to you
- Click "Create Cluster"
- Wait 2-3 minutes for cluster to be ready

### 3. Setup Database User
- Go to "Database Access" tab
- Click "Add New Database User"
- Create username: `jobplatform_user`
- Create password: (save this password securely)
- Click "Add User"

### 4. Whitelist IP Addresses
- Go to "Network Access" tab
- Click "Add IP Address"
- Click "Allow Access from Anywhere" (or add 0.0.0.0/0)
- Click "Confirm"

### 5. Get Connection String
- Go to "Clusters" tab
- Click "Connect" button
- Choose "Connect your application"
- Copy the connection string
- Replace `<password>` with your password
- Example: `mongodb+srv://jobplatform_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/job_platform?retryWrites=true&w=majority`

---

## **STEP 2: Deploy Backend on Render.com (10 minutes)**

### 1. Create Render Account
- Go to: https://render.com
- Sign up with GitHub account (easier)
- Authorize Render to access your GitHub

### 2. Create Web Service
- Dashboard → Click "New +"
- Select "Web Service"
- Select "job-platform" repository
- Click "Connect"

### 3. Configure Deployment
- **Name:** `job-platform-api`
- **Environment:** `Node`
- **Build Command:** `npm install`
- **Start Command:** `npm start`

### 4. Add Environment Variables
- Click "Advanced" (expand)
- Add environment variables:
  ```
  MONGODB_URI = mongodb+srv://jobplatform_user:PASSWORD@cluster0.xxxxx.mongodb.net/job_platform
  PORT = 10000
  NODE_ENV = production
  ```
- Replace PASSWORD with your MongoDB password

### 5. Deploy
- Click "Create Web Service"
- Wait 5-10 minutes for deployment
- Copy the live URL (e.g., `https://job-platform-api.onrender.com`)

### 6. Update Backend Code
- Edit `backend/server.js`
- Update CORS to allow frontend origin:
```javascript
app.use(cors({
  origin: ['http://localhost:3000', 'https://YOUR_VERCEL_URL.vercel.app'],
  credentials: true
}));
```

---

## **STEP 3: Deploy Frontend on Vercel (5 minutes)**

### 1. Create Vercel Account
- Go to: https://vercel.com
- Sign up with GitHub account
- Authorize Vercel to access your GitHub

### 2. Import Project
- Click "Add New..." → "Project"
- Select "job-platform" repository
- Click "Import"

### 3. Configure Project
- **Framework Preset:** `Next.js`
- Leave other settings as default

### 4. Add Environment Variables
- Click "Environment Variables"
- Add:
  ```
  NEXT_PUBLIC_API_BASE_URL = https://job-platform-api.onrender.com/api
  ```
- Click "Deploy"

### 5. Get Frontend URL
- Wait for deployment (2-3 minutes)
- Copy live URL (e.g., `https://job-platform.vercel.app`)

### 6. Update CORS
- Go back to Render backend settings
- Update CORS origin to your Vercel URL
- Save and redeploy

---

## **STEP 4: Test Live Application**

1. **Test Frontend:**
   - Go to: `https://YOUR_VERCEL_URL.vercel.app`
   - Create a job in admin panel
   - View jobs on homepage

2. **Test API:**
   - Go to: `https://YOUR_RENDER_URL.onrender.com/api/jobs`
   - Should see JSON response with jobs

3. **Database Check:**
   - MongoDB Atlas Dashboard → Collections → View data
   - Should see your jobs and applications

---

## **Live Submission Links**

Once deployed, you can submit:

### Frontend Link (to submit)
```
https://YOUR_USERNAME.vercel.app
```

### Backend API Link (for documentation)
```
https://job-platform-api.onrender.com/api
```

### GitHub Repository Link (for code review)
```
https://github.com/Pankaj231123/job-platform
```

---

## **Common Issues & Solutions**

### Issue 1: Backend returns 503 error
**Solution:** Render free tier sleeps after 15 minutes. Click "Manual Deploy" on Render dashboard to wake it up.

### Issue 2: CORS errors when creating job
**Solution:** Update CORS in `backend/server.js` with your Vercel URL. Redeploy backend.

### Issue 3: MongoDB connection failed
**Solution:** 
- Check IP whitelist on MongoDB Atlas
- Verify password is correct
- Ensure connection string has correct database name

### Issue 4: Next.js build fails on Vercel
**Solution:** Check build logs on Vercel, usually missing environment variable.

---

## **Free Tier Limitations**

| Service | Free Tier | Limitations |
|---------|-----------|-------------|
| Vercel | ✅ Included | Generous free tier, builds limited |
| Render | ✅ Free | 750 hours/month, spins down after 15 min inactivity |
| MongoDB Atlas | ✅ 512MB | Enough for development, no credit card needed |

---

## **Next Steps for Production**

When ready for real users:
1. Upgrade Render to Paid ($7/month) for always-on backend
2. Upgrade MongoDB to M2+ cluster ($9/month) for better performance
3. Buy custom domain and connect to Vercel
4. Setup CI/CD with GitHub Actions

---

## **Support Resources**

- Vercel Docs: https://vercel.com/docs
- Render Docs: https://render.com/docs
- MongoDB Docs: https://docs.atlas.mongodb.com
- Next.js Deployment: https://nextjs.org/learn/basics/deploying-nextjs-app

