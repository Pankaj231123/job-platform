# Job Platform

A modern, full-stack job board application built with Next.js, Express.js, and MongoDB. Job Platform enables users to browse job listings, search by category and location, apply for positions, and allows administrators to post and manage jobs.

## 🎯 Features

- **Job Browsing**: Browse all available job listings with detailed information
- **Advanced Search**: Search jobs by keyword with real-time filtering
- **Category Filtering**: Filter jobs by category (Technology, Design, Marketing, Sales, Finance, HR, Engineering, Business)
- **Location Search**: Filter positions by location
- **Job Details**: View comprehensive job descriptions and company information
- **Job Applications**: Submit applications directly from job detail pages
- **Admin Dashboard**: Create, view, and manage job postings
- **Responsive Design**: Fully responsive on mobile, tablet, and desktop
- **Modern UI**: Clean, intuitive interface with professional design
- **RESTful API** with comprehensive endpoints
- **MongoDB Database** for job and application persistence
- **Input Validation** on all endpoints
- **Error Handling** with meaningful responses
- **CORS Support** for frontend integration

## 🏗️ Project Structure

```
QuickHire/
├── frontend/                    # Next.js application
│   ├── app/
│   │   ├── page.js             # Home page
│   │   ├── layout.js           # Root layout
│   │   ├── jobs/               # Job pages
│   │   └── admin/              # Admin pages
│   ├── components/             # Reusable components
│   ├── services/               # API calls
│   ├── hooks/                  # Custom hooks
│   ├── lib/                    # Utilities & validators
│   ├── package.json
│   └── README.md
│
├── backend/                    # Express.js application
│   ├── src/
│   │   ├── config/            # Database config
│   │   ├── controllers/       # Business logic
│   │   ├── models/            # MongoDB schemas
│   │   ├── routes/            # API endpoints
│   │   ├── middlewares/       # Custom middlewares
│   │   ├── utils/             # Helper functions
│   │   ├── app.js             # Express setup
│   │   └── server.js          # Entry point
│   ├── package.json
│   ├── .env
│   └── README.md
│
└── README.md                  # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd QuickHire
```

#### 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
MONGODB_URI=mongodb://localhost:27017/quickhire
PORT=5000
NODE_ENV=development
EOF

# Start the backend server
npm run dev
# Server will run on http://localhost:5000
```

#### 3. Setup Frontend

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env.local file
cat > .env.local << EOF
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
EOF

# Start the frontend development server
npm run dev
# Application will run on http://localhost:3000
```

### Running Both Servers

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Access the application at `http://localhost:3000`

## 📚 API Endpoints

### Jobs
- `GET /api/jobs` - Get all jobs
- `GET /api/jobs/:id` - Get job by ID
- `POST /api/jobs` - Create a new job
- `PUT /api/jobs/:id` - Update a job
- `DELETE /api/jobs/:id` - Delete a job

### Applications
- `POST /api/applications` - Submit application
- `GET /api/applications` - Get all applications
- `GET /api/applications/job/:jobId` - Get applications for a job
- `DELETE /api/applications/:id` - Delete application

## 💾 Database Schema

### Job Model
```javascript
{
  title: String (required),
  company: String (required),
  location: String (required),
  category: String (enum: [Technology, Design, Marketing, Sales, HR, Finance]),
  description: String (required),
  created_at: Date,
  updated_at: Date
}
```

### Application Model
```javascript
{
  job_id: ObjectId (reference to Job),
  name: String (required),
  email: String (required, validated),
  resume_link: String (required, valid URL),
  cover_note: String,
  created_at: Date
}
```

## 🔍 Technology Stack

### Frontend
- **Next.js 14** - React framework
- **React 18** - UI library
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **JavaScript** - Programming language

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Validator.js** - Input validation
- **CORS** - Cross-origin resource sharing

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: Default (< 768px)
- **Tablet**: md (768px - 1024px)
- **Desktop**: lg (1024px+)

## ✅ Validation

### Client-side
- Email format validation
- URL validation for resume links
- Required field checking

### Server-side
- Email validation (via validator.js)
- URL validation
- Job category enumeration
- Text length validation

## 🌟 Key Features Implemented

- ✅ Job listings with search and filter
- ✅ Job detail pages
- ✅ Application submission form
- ✅ Admin panel for job management
- ✅ Responsive design
- ✅ RESTful API
- ✅ MongoDB integration
- ✅ Input validation
- ✅ Error handling
- ✅ Clean code structure

## 📦 Build & Deploy

### Frontend Build
```bash
cd frontend
npm run build
npm start
```

### Backend Deployment
```bash
cd backend
npm start
```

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

## 📝 Notes

- All endpoints return JSON responses
- Input validation is performed both client and server-side
- Error messages are user-friendly
- MongoDB timestamps are auto-managed
- CORS is enabled for frontend-backend communication

## 🎯 Future Enhancements

- User authentication (JWT)
- Email notifications
- Advanced filtering and sorting
- Job bookmarking
- User profiles
- Company profiles
- Review/rating system
- Payment integration for premium listings

## 📄 License

MIT License - feel free to use this project for your portfolio

## 👨‍💻 Author

Created as part of the QuickHire job board application project.
