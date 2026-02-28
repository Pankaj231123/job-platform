# QuickHire - Architecture & Data Flow Diagram

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    WEB BROWSER (Client)                         │
│                  http://localhost:3000                          │
└─────────────────────────────────────────────────────────────────┘
                              ↕
                         (HTTP/JSON)
                              ↕
┌─────────────────────────────────────────────────────────────────┐
│              FRONTEND - NEXT.JS APPLICATION                     │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │  Pages       │  │  Components  │  │  Services    │          │
│  ├──────────────┤  ├──────────────┤  ├──────────────┤          │
│  │ Home         │  │ JobCard      │  │ API Client   │          │
│  │ Jobs List    │  │ JobFilter    │  │ (Axios)      │          │
│  │ Job Details  │  │ ApplyForm    │  │              │          │
│  │ Admin        │  │ JobForm      │  │              │          │
│  │ Layout       │  │ Navbar       │  │              │          │
│  │              │  │ Footer       │  │              │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│         ↓                                      ↓                │
│  ┌──────────────────────────────────────────────────────┐      │
│  │  State Management (React Hooks)                      │      │
│  │  - useState for local state                          │      │
│  │  - useEffect for side effects                        │      │
│  │  - Custom hooks (useJobs)                            │      │
│  └──────────────────────────────────────────────────────┘      │
│                           ↓                                     │
│  ┌──────────────────────────────────────────────────────┐      │
│  │  Styling & Validation                                │      │
│  │  - Tailwind CSS (responsive)                         │      │
│  │  - Form validators                                   │      │
│  └──────────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────────────┘
                              ↕
                    RESTful API (JSON)
                        Port 5000
                              ↕
┌─────────────────────────────────────────────────────────────────┐
│           BACKEND - EXPRESS.JS APPLICATION                      │
│                                                                 │
│  ┌────────────────┐  ┌────────────────┐                        │
│  │  Routes        │  │  Controllers   │                        │
│  ├────────────────┤  ├────────────────┤                        │
│  │ /api/jobs      │→ │ Job Logic      │                        │
│  │ /api/apps      │→ │ App Logic      │                        │
│  └────────────────┘  └────────────────┘                        │
│         ↓                       ↓                               │
│  ┌─────────────────────────────────────┐                       │
│  │  Middleware                         │                       │
│  │  - Error handler                    │                       │
│  │  - CORS                             │                       │
│  │  - JSON parser                      │                       │
│  │  - Validation                       │                       │
│  └─────────────────────────────────────┘                       │
│         ↓                                                        │
│  ┌─────────────────────────────────────┐                       │
│  │  Models (Mongoose)                  │                       │
│  │  ├─ Job Model                       │                       │
│  │  └─ Application Model               │                       │
│  └─────────────────────────────────────┘                       │
└─────────────────────────────────────────────────────────────────┘
                              ↕
                       MongoDB Driver
                              ↕
┌─────────────────────────────────────────────────────────────────┐
│              DATABASE - MONGODB                                 │
│                                                                 │
│  ┌──────────────────┐    ┌──────────────────┐                  │
│  │ Jobs Collection  │    │ Applications     │                  │
│  ├──────────────────┤    │ Collection       │                  │
│  │ _id (ObjectId)   │    ├──────────────────┤                  │
│  │ title            │    │ _id (ObjectId)   │                  │
│  │ company          │    │ job_id (FK)      │                  │
│  │ location         │    │ name             │                  │
│  │ category         │    │ email            │                  │
│  │ description      │    │ resume_link      │                  │
│  │ created_at       │    │ cover_note       │                  │
│  │ updated_at       │    │ created_at       │                  │
│  └──────────────────┘    └──────────────────┘                  │
│         ↑                        ↑                              │
│         └────────────────────────┘                              │
│         (One-to-Many Relationship)                              │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📊 Data Flow Diagram

### 1. User Browsing Jobs
```
User Visit Home Page
       ↓
Load /api/jobs
       ↓
Backend retrieves from MongoDB
       ↓
Returns JSON with jobs array
       ↓
Frontend renders JobCard components
       ↓
User sees job listings
```

### 2. Job Search & Filter
```
User enters search term
       ↓
Client-side filtering
       ↓
JobFilter component filters jobs
       ↓
UI updates with filtered results
       ↓
User sees filtered jobs
```

### 3. View Job Details
```
User clicks job card
       ↓
Navigate to /jobs/[id]
       ↓
Fetch single job with /api/jobs/:id
       ↓
Backend retrieves from MongoDB
       ↓
Display job details with apply form
```

### 4. Submit Application
```
User fills apply form
       ↓
Client-side validation
       ↓
POST /api/applications
       ↓
Backend validates input
       ↓
Save to MongoDB Applications collection
       ↓
Return success response
       ↓
Show success message to user
```

### 5. Admin Create Job
```
Admin clicks "Add New Job"
       ↓
JobForm component displays
       ↓
Admin fills job details
       ↓
Client-side validation
       ↓
POST /api/jobs
       ↓
Backend validates
       ↓
Save to MongoDB Jobs collection
       ↓
Return created job
       ↓
Show success message
       ↓
Refresh jobs list
```

### 6. Admin Delete Job
```
Admin clicks delete button
       ↓
Confirmation dialog
       ↓
DELETE /api/jobs/:id
       ↓
Backend removes from MongoDB
       ↓
Return success response
       ↓
Remove from UI
       ↓
Refresh jobs list
```

---

## 🔄 Component Hierarchy

```
App (Root Layout)
│
├── Navbar
├── Main Content
│   ├── Home Page
│   │   ├── HeroSection
│   │   ├── CategoryGrid
│   │   ├── FeaturedJobs
│   │   │   └── JobCard (x3)
│   │   ├── LatestJobs
│   │   │   └── JobCard (x6)
│   │   └── CTASection
│   │
│   ├── Jobs Page
│   │   ├── JobFilter
│   │   │   ├── Search Input
│   │   │   ├── Category Select
│   │   │   └── Location Select
│   │   └── JobList
│   │       └── JobCard (x n)
│   │
│   ├── Job Details Page
│   │   ├── Job Info
│   │   └── ApplyForm
│   │       ├── Name Input
│   │       ├── Email Input
│   │       ├── Resume Link Input
│   │       ├── Cover Note Textarea
│   │       └── Submit Button
│   │
│   └── Admin Page
│       ├── JobForm
│       │   ├── Title Input
│       │   ├── Company Input
│       │   ├── Location Input
│       │   ├── Category Select
│       │   ├── Description Textarea
│       │   └── Submit Button
│       └── AdminJobTable
│           └── Table Row (x n)
│               └── Delete Button
│
└── Footer
```

---

## 🔌 API Request/Response Flow

### GET /api/jobs
```
Request:
GET /api/jobs

Response:
{
  "success": true,
  "message": "Jobs fetched successfully",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Senior React Developer",
      "company": "Tech Corp",
      "location": "San Francisco, CA",
      "category": "Technology",
      "description": "...",
      "created_at": "2024-02-28T10:00:00Z"
    },
    // ... more jobs
  ]
}
```

### POST /api/jobs
```
Request:
POST /api/jobs
Content-Type: application/json

{
  "title": "Senior React Developer",
  "company": "Tech Corp",
  "location": "San Francisco, CA",
  "category": "Technology",
  "description": "..."
}

Response:
{
  "success": true,
  "message": "Job created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Senior React Developer",
    ...
  }
}
```

### POST /api/applications
```
Request:
POST /api/applications
Content-Type: application/json

{
  "job_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "resume_link": "https://example.com/resume.pdf",
  "cover_note": "..."
}

Response:
{
  "success": true,
  "message": "Application submitted successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "job_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    ...
  }
}
```

---

## 📦 Module Dependencies

### Frontend Dependencies
```
next.js
├── react
├── react-dom
├── tailwindcss
│   ├── postcss
│   └── autoprefixer
├── axios
└── eslint
```

### Backend Dependencies
```
express.js
├── mongoose
│   └── mongodb
├── cors
├── dotenv
├── validator
└── nodemon (dev)
```

---

## 🗄️ Database Schema Relationships

```
Jobs Collection
┌──────────────────────────┐
│ _id (Primary Key)        │
│ title                    │
│ company                  │
│ location                 │
│ category                 │
│ description              │
│ created_at               │
│ updated_at               │
└──────────────────────────┘
         │
         │ (One-to-Many)
         │
         ↓
Applications Collection
┌──────────────────────────┐
│ _id (Primary Key)        │
│ job_id (Foreign Key) ←──┤
│ name                     │
│ email                    │
│ resume_link              │
│ cover_note               │
│ created_at               │
└──────────────────────────┘
```

---

## 🚀 Request/Response Cycle

```
┌─────────────────────────────────────────────────────────────┐
│ 1. User Interaction                                         │
│    (Click button, submit form, navigate page)               │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 2. Client-side Validation                                   │
│    (Check required fields, email format, URL format)        │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 3. HTTP Request                                             │
│    (Method: GET/POST/PUT/DELETE)                            │
│    (Headers: Content-Type: application/json)                │
│    (Body: JSON data for POST/PUT)                           │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 4. Route Matching                                           │
│    (Express router matches request to handler)              │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 5. Middleware Processing                                    │
│    (CORS check, JSON parsing, validation)                   │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 6. Controller Logic                                         │
│    (Business logic, data processing)                        │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 7. Database Operation                                       │
│    (Query/Insert/Update/Delete from MongoDB)                │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 8. Response Formation                                       │
│    (Format JSON response with status and data)              │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 9. HTTP Response                                            │
│    (Status: 200/201/400/404/500)                            │
│    (Body: JSON response)                                    │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 10. Frontend Processing                                     │
│     (Parse JSON, update state, re-render UI)                │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│ 11. User Feedback                                           │
│     (Show success/error message, update display)            │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔐 Validation Flow

```
CLIENT-SIDE VALIDATION
├── Required fields check
├── Email format validation
├── URL format validation
└── Form submission

SERVER-SIDE VALIDATION
├── Mongoose schema validation
├── Email format check
├── URL validation
├── Enum category check
└── Text length validation

ERROR HANDLING
├── Invalid input → 400 Bad Request
├── Not found → 404 Not Found
├── Server error → 500 Server Error
└── Success → 200/201 with data
```

---

## 📱 Responsive Breakpoints

```
Mobile (xs)
├─ < 640px
├─ Stack all columns
├─ Full width components
└─ Single column layout

Tablet (md)
├─ 640px - 1024px
├─ 2-3 column layout
├─ Sidebar becomes visible
└─ Grid with medium gaps

Desktop (lg)
├─ > 1024px
├─ Full featured layout
├─ Multi-column design
└─ Optimized spacing
```

---

## 🎯 Key Architecture Principles

1. **Separation of Concerns**
   - Frontend handles UI and user interaction
   - Backend handles data and business logic
   - Database stores persistent data

2. **RESTful API Design**
   - Resources represented by URLs
   - Standard HTTP methods (GET, POST, PUT, DELETE)
   - JSON for data exchange

3. **Component Architecture**
   - Reusable components
   - Single responsibility
   - Props for customization

4. **Validation Layers**
   - Client-side for UX
   - Server-side for security
   - Database for integrity

5. **Error Handling**
   - Graceful degradation
   - User-friendly messages
   - Proper HTTP status codes

---

**Architecture Last Updated**: February 28, 2026
