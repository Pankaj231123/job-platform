# QuickHire - Complete Project Structure

## 📁 Full Directory Tree

```
QuickHire/
│
├── frontend/                                    # Next.js Application
│   ├── app/
│   │   ├── page.js                             # Home page component
│   │   ├── layout.js                           # Root layout wrapper
│   │   ├── globals.css                         # Global styles
│   │   │
│   │   ├── jobs/
│   │   │   ├── page.js                         # Jobs listing page
│   │   │   │
│   │   │   └── [id]/
│   │   │       └── page.js                     # Job details page
│   │   │
│   │   └── admin/
│   │       └── page.js                         # Admin dashboard
│   │
│   ├── components/
│   │   │
│   │   ├── layout/
│   │   │   ├── Navbar.jsx                      # Navigation bar
│   │   │   └── Footer.jsx                      # Footer section
│   │   │
│   │   ├── home/
│   │   │   ├── HeroSection.jsx                 # Hero banner
│   │   │   ├── CategoryGrid.jsx                # Job categories grid
│   │   │   ├── FeaturedJobs.jsx                # Featured jobs section
│   │   │   ├── LatestJobs.jsx                  # Latest jobs section
│   │   │   └── CTASection.jsx                  # Call-to-action section
│   │   │
│   │   ├── jobs/
│   │   │   ├── JobCard.jsx                     # Single job card
│   │   │   ├── JobList.jsx                     # Jobs list wrapper
│   │   │   ├── JobFilter.jsx                   # Filter sidebar
│   │   │   └── ApplyForm.jsx                   # Application form
│   │   │
│   │   └── admin/
│   │       ├── JobForm.jsx                     # Create job form
│   │       └── AdminJobTable.jsx               # Job management table
│   │
│   ├── services/
│   │   └── api.js                              # API service calls
│   │
│   ├── hooks/
│   │   └── useJobs.js                          # Custom hook for jobs
│   │
│   ├── lib/
│   │   └── validators.js                       # Validation functions
│   │
│   ├── styles/
│   │
│   ├── public/                                 # Static assets
│   │
│   ├── package.json                            # Frontend dependencies
│   ├── next.config.js                          # Next.js configuration
│   ├── tailwind.config.js                      # Tailwind CSS config
│   ├── postcss.config.js                       # PostCSS configuration
│   ├── .env.local                              # Environment variables
│   ├── .gitignore                              # Git ignore rules
│   ├── jsconfig.json                           # JS config (auto-generated)
│   └── README.md                               # Frontend documentation
│
│
├── backend/                                     # Express.js API
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                           # Database connection
│   │   │
│   │   ├── controllers/
│   │   │   ├── job.controller.js               # Job business logic
│   │   │   └── application.controller.js       # Application logic
│   │   │
│   │   ├── models/
│   │   │   ├── job.model.js                    # Job Mongoose schema
│   │   │   └── application.model.js            # Application schema
│   │   │
│   │   ├── routes/
│   │   │   ├── job.routes.js                   # Job API endpoints
│   │   │   └── application.routes.js           # Application endpoints
│   │   │
│   │   ├── middlewares/
│   │   │   ├── validation.middleware.js        # Request validation
│   │   │   └── error.middleware.js             # Error handling
│   │   │
│   │   ├── utils/
│   │   │   └── apiResponse.js                  # Response formatter
│   │   │
│   │   ├── app.js                              # Express app setup
│   │   └── server.js                           # Server entry point
│   │
│   ├── package.json                            # Backend dependencies
│   ├── .env                                    # Environment variables
│   ├── .gitignore                              # Git ignore rules
│   └── README.md                               # Backend documentation
│
│
├── README.md                                   # Main project documentation
├── QUICK_START.md                              # Quick setup guide
├── IMPLEMENTATION_PLAN.md                      # Detailed implementation plan
└── .gitignore                                  # Global git ignore
```

---

## 📊 File Count Summary

### Frontend
- **Pages**: 5 files (home, jobs, job details, admin, layout)
- **Components**: 15 files
  - Layout: 2
  - Home: 5
  - Jobs: 4
  - Admin: 2
  - Other: 2
- **Services**: 1 file
- **Hooks**: 1 file
- **Utils**: 1 file
- **Config**: 5 files (package.json, next.config.js, tailwind.config.js, etc.)
- **Total Frontend**: ~30 files

### Backend
- **Controllers**: 2 files
- **Models**: 2 files
- **Routes**: 2 files
- **Middlewares**: 2 files
- **Utils**: 1 file
- **Config**: 1 file (db.js)
- **Server**: 2 files (app.js, server.js)
- **Config Files**: 3 files (package.json, .env, .gitignore)
- **Docs**: 1 file (README.md)
- **Total Backend**: ~16 files

### Root Level
- **Documentation**: 3 files (README.md, QUICK_START.md, IMPLEMENTATION_PLAN.md)
- **Config**: 1 file (.gitignore)
- **Total Root**: ~4 files

**TOTAL PROJECT FILES: ~50 files**

---

## 🔗 Key File Relationships

### Frontend Data Flow
```
User Browser
    ↓
Next.js Pages (app/*)
    ↓
React Components (components/*)
    ↓
API Service (services/api.js)
    ↓
Axios HTTP Requests
    ↓
Express Backend API
```

### Backend Data Flow
```
HTTP Request
    ↓
Express Server (app.js)
    ↓
Routes (routes/*)
    ↓
Controllers (controllers/*)
    ↓
Models (models/*)
    ↓
MongoDB Database
    ↓
Response (JSON)
```

---

## 📋 Page & Route Map

### Frontend Pages
| Page | Path | Components Used |
|------|------|-----------------|
| Home | `/` | HeroSection, CategoryGrid, FeaturedJobs, LatestJobs, CTASection |
| Jobs List | `/jobs` | JobList, JobFilter |
| Job Details | `/jobs/[id]` | JobCard, ApplyForm |
| Admin | `/admin` | JobForm, AdminJobTable |

### Backend Routes
| Method | Path | Controller |
|--------|------|-----------|
| GET | `/api/jobs` | job.getAllJobs |
| GET | `/api/jobs/:id` | job.getJobById |
| POST | `/api/jobs` | job.createJob |
| PUT | `/api/jobs/:id` | job.updateJob |
| DELETE | `/api/jobs/:id` | job.deleteJob |
| POST | `/api/applications` | application.submitApplication |
| GET | `/api/applications` | application.getAllApplications |
| GET | `/api/applications/job/:jobId` | application.getApplicationsByJobId |
| DELETE | `/api/applications/:id` | application.deleteApplication |

---

## 🔧 Configuration Files

### Frontend Config Files
- **package.json**: Dependencies and scripts
- **next.config.js**: Next.js configuration
- **tailwind.config.js**: Tailwind CSS theming
- **postcss.config.js**: CSS processing
- **.env.local**: Environment variables
- **.gitignore**: Git ignore rules
- **jsconfig.json**: Path aliases (auto-generated)

### Backend Config Files
- **package.json**: Dependencies and scripts
- **.env**: Environment variables
- **.gitignore**: Git ignore rules

---

## 📦 Dependencies

### Frontend Dependencies
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "next": "^14.0.0",
  "axios": "^1.6.0",
  "tailwindcss": "^3.3.0"
}
```

### Frontend Dev Dependencies
```json
{
  "autoprefixer": "^10.4.16",
  "postcss": "^8.4.31",
  "eslint": "^8.50.0",
  "eslint-config-next": "^14.0.0"
}
```

### Backend Dependencies
```json
{
  "express": "^4.18.2",
  "mongoose": "^7.5.0",
  "dotenv": "^16.3.1",
  "cors": "^2.8.5",
  "validator": "^13.11.0"
}
```

### Backend Dev Dependencies
```json
{
  "nodemon": "^3.0.1"
}
```

---

## 🚀 How to Navigate the Project

### For Frontend Development
1. Start with `frontend/app/page.js` (home page)
2. Check `frontend/components/` for reusable components
3. Look at `frontend/services/api.js` for API calls
4. Modify styling in `frontend/app/globals.css` and component files

### For Backend Development
1. Start with `backend/src/server.js` (entry point)
2. Check `backend/src/routes/` for API endpoints
3. Look at `backend/src/controllers/` for business logic
4. Review `backend/src/models/` for data schemas

### For Integration Testing
1. Start both servers
2. Create test data via `/admin` page
3. Verify data appears in `/jobs` page
4. Test API endpoints directly with Postman or curl

---

## 📝 File Purposes Quick Reference

### Frontend Key Files
| File | Purpose |
|------|---------|
| `app/page.js` | Home page - displays hero, categories, featured jobs |
| `app/jobs/page.js` | Jobs list page with search/filter |
| `app/jobs/[id]/page.js` | Job details page with apply form |
| `app/admin/page.js` | Admin dashboard for managing jobs |
| `services/api.js` | All API communication logic |
| `components/jobs/JobFilter.jsx` | Search and filter functionality |
| `components/jobs/ApplyForm.jsx` | Job application form |

### Backend Key Files
| File | Purpose |
|------|---------|
| `server.js` | Server startup and configuration |
| `app.js` | Express app setup and middleware |
| `models/job.model.js` | Job database schema and validation |
| `models/application.model.js` | Application schema with relationships |
| `controllers/job.controller.js` | Job CRUD operations |
| `controllers/application.controller.js` | Application submission and retrieval |
| `routes/job.routes.js` | Job API endpoints |
| `routes/application.routes.js` | Application API endpoints |

---

## 🔐 Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/quickhire
PORT=5000
NODE_ENV=development
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
```

---

## ✨ Special Features by File

### Frontend Highlights
- **Responsive Design**: All components use Tailwind CSS with responsive classes
- **Client-side Validation**: `lib/validators.js` validates forms before submission
- **State Management**: Uses React hooks (useState, useEffect) for state
- **API Integration**: Centralized API calls in `services/api.js`
- **Reusable Components**: Components split into logical sections

### Backend Highlights
- **Mongoose Schemas**: Proper validation at database level
- **Error Handling**: Consistent error response format
- **CORS Enabled**: Allows frontend communication
- **Input Validation**: Server-side validation for all inputs
- **Relationship Handling**: Job and Application models properly linked

---

## 📚 Documentation Files

1. **README.md** - Main project overview and getting started
2. **QUICK_START.md** - 5-minute setup guide
3. **IMPLEMENTATION_PLAN.md** - Detailed task breakdown and timeline
4. **backend/README.md** - Backend-specific documentation and API details
5. **frontend/README.md** - Frontend-specific documentation and features
6. **FOLDER_STRUCTURE.md** - This file (detailed file organization)

---

## 🎯 Project Organization Principles

1. **Separation of Concerns**: Each file has a single responsibility
2. **Reusability**: Components and functions are modular
3. **Scalability**: Structure allows easy addition of new features
4. **Maintainability**: Clear naming and organized structure
5. **Best Practices**: Follows industry standards and conventions

---

**Last Updated**: February 28, 2026  
**Total Files**: ~50  
**Frontend Files**: ~30  
**Backend Files**: ~16  
**Documentation Files**: ~4
