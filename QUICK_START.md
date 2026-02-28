# QuickHire - Quick Start Guide

## ⚡ 5-Minute Setup

### Prerequisites
- Node.js v16+
- MongoDB (local or Atlas)
- Terminal/Command Prompt

---

## 🚀 Step 1: Backend Setup (2 minutes)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Start backend server
npm run dev
```

✓ Backend running on `http://localhost:5000`

**What to do if MongoDB is not running:**
- Local: Start MongoDB with `mongod`
- Or update `.env` with MongoDB Atlas connection string

---

## 🎨 Step 2: Frontend Setup (2 minutes)

Open a **new terminal window**:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start frontend server
npm run dev
```

✓ Frontend running on `http://localhost:3000`

---

## 🧪 Step 3: Quick Test (1 minute)

### 1. Open Frontend
- Go to `http://localhost:3000`
- You should see the QuickHire homepage with hero section and featured jobs

### 2. Browse Jobs
- Click "Browse Jobs" or navigate to `/jobs`
- You'll see the job listings page
- Try the search and filter functionality

### 3. Create a Job (Admin)
- Go to `/admin` page
- Click "Add New Job"
- Fill in the form:
  - Title: `Senior React Developer`
  - Company: `Tech Corp`
  - Location: `San Francisco, CA`
  - Category: `Technology`
  - Description: `We are looking for an experienced React developer...`
- Click "Create Job"

### 4. View Job Details
- Go back to jobs page
- Click on the newly created job
- You should see full details and apply form

### 5. Apply for Job
- Still on job details page
- Click "Apply Now"
- Fill in:
  - Name: `John Doe`
  - Email: `john@example.com`
  - Resume Link: `https://example.com/resume.pdf`
  - Cover Note: `I'm interested in this position...`
- Click "Submit Application"

---

## 📁 Folder Structure Quick Reference

```
QuickHire/
├── backend/              # Node.js/Express API
│   ├── src/
│   │   ├── models/      # Database schemas
│   │   ├── controllers/ # Business logic
│   │   ├── routes/      # API endpoints
│   │   └── server.js    # Start here
│   └── package.json
│
├── frontend/            # Next.js application
│   ├── app/
│   │   ├── page.js      # Home page
│   │   ├── jobs/        # Job pages
│   │   └── admin/       # Admin pages
│   ├── components/      # React components
│   └── package.json
│
└── README.md            # Main documentation
```

---

## 🔗 Important URLs

| Feature | URL |
|---------|-----|
| Home Page | http://localhost:3000 |
| Jobs List | http://localhost:3000/jobs |
| Job Details | http://localhost:3000/jobs/[id] |
| Admin Panel | http://localhost:3000/admin |
| API Health | http://localhost:5000/api/health |
| Get All Jobs | http://localhost:5000/api/jobs |

---

## 🛠️ Common Commands

### Backend
```bash
cd backend
npm install          # Install dependencies
npm run dev          # Start development server
npm start            # Start production server
```

### Frontend
```bash
cd frontend
npm install          # Install dependencies
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production build
npm run lint         # Run linter
```

---

## 🔍 Troubleshooting

### "Cannot connect to MongoDB"
- Make sure MongoDB is running
- Check `.env` file has correct MONGODB_URI
- Try connecting to MongoDB Atlas instead

### "Port 5000 already in use"
- Change PORT in backend `.env`
- Or kill the process using port 5000

### "Port 3000 already in use"
- Start frontend on different port: `npm run dev -- -p 3001`

### "API not responding"
- Check backend is running: `http://localhost:5000/api/health`
- Check `.env.local` has correct API URL
- Check CORS is enabled in backend

### "No jobs appearing"
- Create jobs from admin panel first
- Check MongoDB is storing data
- Check browser console for errors

---

## 📚 File Locations to Know

| What | Location |
|------|----------|
| Backend env vars | `backend/.env` |
| Frontend env vars | `frontend/.env.local` |
| Home page | `frontend/app/page.js` |
| Jobs API | `backend/src/routes/job.routes.js` |
| Job model | `backend/src/models/job.model.js` |
| API service | `frontend/services/api.js` |

---

## 🎓 How It Works

1. **User visits frontend** → Next.js serves the page
2. **Frontend calls API** → Axios sends request to backend
3. **Backend processes** → Express handles the request
4. **Database access** → Mongoose interacts with MongoDB
5. **Response sent** → Data returned to frontend
6. **UI updates** → React renders the data

---

## ✅ Checklist Before Deployment

- [ ] Both servers running without errors
- [ ] Can create jobs in admin panel
- [ ] Can see jobs on jobs list page
- [ ] Can view job details
- [ ] Can apply for jobs
- [ ] Can delete jobs from admin
- [ ] Filter and search work
- [ ] Mobile responsive
- [ ] No console errors

---

## 📞 Need Help?

Check the comprehensive documentation:
- Main: `README.md`
- Backend: `backend/README.md`
- Frontend: `frontend/README.md`
- Plan: `IMPLEMENTATION_PLAN.md`

---

**Ready to start? Run both servers and visit http://localhost:3000! 🚀**
