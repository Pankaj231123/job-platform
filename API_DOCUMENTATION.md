# QuickHire API Documentation

## 🔌 API Overview

The QuickHire backend provides a RESTful API for managing job listings and applications.

- **Base URL**: `http://localhost:5000/api`
- **Content-Type**: `application/json`
- **Response Format**: JSON

---

## 📋 API Endpoints

### Jobs Endpoints

#### 1. Get All Jobs
```
GET /api/jobs
```

**Description**: Retrieve all job listings

**Response**: 
```json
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
      "description": "We are looking for...",
      "created_at": "2024-02-28T10:00:00Z",
      "updated_at": "2024-02-28T10:00:00Z"
    }
  ]
}
```

**Status Codes**: 200 (Success), 500 (Server Error)

---

#### 2. Get Single Job
```
GET /api/jobs/:id
```

**Parameters**:
- `id` (path) - Job MongoDB ID

**Response**:
```json
{
  "success": true,
  "message": "Job fetched successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Senior React Developer",
    "company": "Tech Corp",
    "location": "San Francisco, CA",
    "category": "Technology",
    "description": "We are looking for...",
    "created_at": "2024-02-28T10:00:00Z",
    "updated_at": "2024-02-28T10:00:00Z"
  }
}
```

**Status Codes**: 200 (Success), 404 (Not Found), 500 (Server Error)

---

#### 3. Create Job
```
POST /api/jobs
```

**Request Body**:
```json
{
  "title": "Senior React Developer",
  "company": "Tech Corp",
  "location": "San Francisco, CA",
  "category": "Technology",
  "description": "We are looking for an experienced React developer with 5+ years of experience..."
}
```

**Validation**:
- `title`: Required, min 3 characters
- `company`: Required, min 2 characters
- `location`: Required
- `category`: Required, enum (Technology, Design, Marketing, Sales, Human Resources, Finance)
- `description`: Required, min 20 characters

**Response**:
```json
{
  "success": true,
  "message": "Job created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Senior React Developer",
    "company": "Tech Corp",
    "location": "San Francisco, CA",
    "category": "Technology",
    "description": "...",
    "created_at": "2024-02-28T10:05:00Z",
    "updated_at": "2024-02-28T10:05:00Z"
  }
}
```

**Status Codes**: 201 (Created), 400 (Bad Request), 500 (Server Error)

---

#### 4. Update Job
```
PUT /api/jobs/:id
```

**Parameters**:
- `id` (path) - Job MongoDB ID

**Request Body**: Same as create job

**Response**: Updated job object

**Status Codes**: 200 (Success), 400 (Bad Request), 404 (Not Found), 500 (Server Error)

---

#### 5. Delete Job
```
DELETE /api/jobs/:id
```

**Parameters**:
- `id` (path) - Job MongoDB ID

**Response**:
```json
{
  "success": true,
  "message": "Job deleted successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Senior React Developer",
    ...
  }
}
```

**Status Codes**: 200 (Success), 404 (Not Found), 500 (Server Error)

---

### Applications Endpoints

#### 1. Submit Application
```
POST /api/applications
```

**Request Body**:
```json
{
  "job_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "resume_link": "https://example.com/resume.pdf",
  "cover_note": "I am very interested in this position because..."
}
```

**Validation**:
- `job_id`: Required, must be valid MongoDB ID
- `name`: Required, min 2 characters
- `email`: Required, must be valid email format
- `resume_link`: Required, must be valid URL
- `cover_note`: Optional, max 5000 characters

**Response**:
```json
{
  "success": true,
  "message": "Application submitted successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "job_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "resume_link": "https://example.com/resume.pdf",
    "cover_note": "...",
    "created_at": "2024-02-28T10:10:00Z"
  }
}
```

**Status Codes**: 201 (Created), 400 (Bad Request), 404 (Job Not Found), 500 (Server Error)

---

#### 2. Get All Applications
```
GET /api/applications
```

**Description**: Retrieve all job applications

**Response**:
```json
{
  "success": true,
  "message": "Applications fetched successfully",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "job_id": {
        "_id": "507f1f77bcf86cd799439011",
        "title": "Senior React Developer",
        "company": "Tech Corp"
      },
      "name": "John Doe",
      "email": "john@example.com",
      "resume_link": "https://example.com/resume.pdf",
      "cover_note": "...",
      "created_at": "2024-02-28T10:10:00Z"
    }
  ]
}
```

**Status Codes**: 200 (Success), 500 (Server Error)

---

#### 3. Get Applications for Specific Job
```
GET /api/applications/job/:jobId
```

**Parameters**:
- `jobId` (path) - Job MongoDB ID

**Response**: Array of applications for that job

**Status Codes**: 200 (Success), 500 (Server Error)

---

#### 4. Delete Application
```
DELETE /api/applications/:id
```

**Parameters**:
- `id` (path) - Application MongoDB ID

**Response**:
```json
{
  "success": true,
  "message": "Application deleted successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    ...
  }
}
```

**Status Codes**: 200 (Success), 404 (Not Found), 500 (Server Error)

---

## 🔍 Database Models

### Job Schema
```javascript
{
  title: String,           // Job title
  company: String,         // Company name
  location: String,        // Job location
  category: String,        // Technology, Design, Marketing, Sales, HR, Finance
  description: String,     // Full job description
  created_at: Date,        // Creation timestamp
  updated_at: Date         // Last update timestamp
}
```

### Application Schema
```javascript
{
  job_id: ObjectId,        // Reference to Job
  name: String,            // Applicant name
  email: String,           // Applicant email
  resume_link: String,     // Link to resume (URL)
  cover_note: String,      // Cover letter/note
  created_at: Date         // Submission timestamp
}
```

---

## ✅ Validation Rules

### Jobs Validation
| Field | Required | Type | Rules |
|-------|----------|------|-------|
| title | Yes | String | Min 3 chars |
| company | Yes | String | Min 2 chars |
| location | Yes | String | Any text |
| category | Yes | String | Enum: Technology, Design, Marketing, Sales, Human Resources, Finance |
| description | Yes | String | Min 20 chars |

### Applications Validation
| Field | Required | Type | Rules |
|-------|----------|------|-------|
| job_id | Yes | ObjectId | Valid MongoDB ID |
| name | Yes | String | Min 2 chars |
| email | Yes | String | Valid email format |
| resume_link | Yes | String | Valid URL |
| cover_note | No | String | Max 5000 chars |

---

## 🔑 Status Codes Reference

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK | Job updated successfully |
| 201 | Created | New job created |
| 400 | Bad Request | Missing required fields |
| 404 | Not Found | Job/Application doesn't exist |
| 500 | Server Error | Database connection error |

---

## 📝 Error Response Format

When an error occurs, the API returns:

```json
{
  "success": false,
  "message": "Error description"
}
```

**Example Error Responses**:

```json
{
  "success": false,
  "message": "Please provide all required fields"
}
```

```json
{
  "success": false,
  "message": "Job not found"
}
```

```json
{
  "success": false,
  "message": "Please provide a valid email"
}
```

---

## 🧪 Testing the API

### Using curl

**Get all jobs**:
```bash
curl http://localhost:5000/api/jobs
```

**Create a job**:
```bash
curl -X POST http://localhost:5000/api/jobs \
  -H "Content-Type: application/json" \
  -d '{
    "title": "React Developer",
    "company": "Tech Corp",
    "location": "NYC",
    "category": "Technology",
    "description": "We are hiring a React developer with experience in Next.js..."
  }'
```

**Submit application**:
```bash
curl -X POST http://localhost:5000/api/applications \
  -H "Content-Type: application/json" \
  -d '{
    "job_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "resume_link": "https://example.com/resume.pdf",
    "cover_note": "I am interested in this role"
  }'
```

### Using Postman

1. Set request type (GET, POST, etc.)
2. Enter URL: `http://localhost:5000/api/jobs`
3. Set Headers: `Content-Type: application/json`
4. Add JSON body for POST requests
5. Click "Send"

### Using Frontend API Service

```javascript
// services/api.js has all functions pre-configured

import { 
  fetchJobs, 
  fetchJobById, 
  createJob, 
  deleteJob,
  submitApplication 
} from '@/services/api'

// Use in components
const jobs = await fetchJobs()
const job = await fetchJobById('507f1f77bcf86cd799439011')
const newJob = await createJob({ title: '...', ... })
await submitApplication({ job_id: '...', name: '...', ... })
```

---

## 🔐 CORS Configuration

The API has CORS enabled to allow requests from:
- `http://localhost:3000` (Frontend dev server)
- Other configured origins

All endpoints are accessible from the frontend without CORS restrictions.

---

## 📊 Common API Patterns

### Get and Display Jobs
```javascript
// Frontend
const jobs = await fetchJobs()  // GET /api/jobs
jobs.forEach(job => {
  // Display job
})
```

### Create and View Job
```javascript
// Create
const newJob = await createJob(formData)  // POST /api/jobs
// View
const job = await fetchJobById(newJob._id)  // GET /api/jobs/{id}
```

### Apply for Job
```javascript
await submitApplication({
  job_id: jobId,
  name: 'John',
  email: 'john@example.com',
  resume_link: 'https://...',
  cover_note: '...'
})  // POST /api/applications
```

### Delete Job
```javascript
await deleteJob(jobId)  // DELETE /api/jobs/{id}
```

---

## 🚀 API Health Check

**Endpoint**: `GET /api/health`

**Response**:
```json
{
  "success": true,
  "message": "Server is running"
}
```

Use this to verify the backend is operational.

---

## 📚 Related Files

- API Service: `frontend/services/api.js`
- Job Controller: `backend/src/controllers/job.controller.js`
- Job Routes: `backend/src/routes/job.routes.js`
- Application Controller: `backend/src/controllers/application.controller.js`
- Application Routes: `backend/src/routes/application.routes.js`

---

**Last Updated**: February 28, 2026
