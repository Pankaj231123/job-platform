# QuickHire Frontend

## Project Description

QuickHire is a simple job board application built with Next.js. It provides a user-friendly interface for browsing job listings, filtering jobs, applying for positions, and an admin panel for managing job postings.

## Tech Stack

- **Framework**: Next.js 14
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Language**: JavaScript

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file with the following variable:
   ```
   NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   The application will run on `http://localhost:3000`

## Building for Production

```bash
npm run build
npm start
```

## File Structure

```
frontend/
├── app/
│   ├── page.js                    # Home page
│   ├── layout.js                  # Root layout
│   ├── globals.css                # Global styles
│   ├── jobs/
│   │   ├── page.js                # Job listings page
│   │   └── [id]/
│   │       └── page.js            # Job details page
│   └── admin/
│       └── page.js                # Admin dashboard
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx             # Navigation bar
│   │   └── Footer.jsx             # Footer component
│   ├── home/
│   │   ├── HeroSection.jsx        # Hero banner
│   │   ├── CategoryGrid.jsx       # Job categories
│   │   ├── FeaturedJobs.jsx       # Featured jobs section
│   │   ├── LatestJobs.jsx         # Latest jobs section
│   │   └── CTASection.jsx         # Call-to-action section
│   ├── jobs/
│   │   ├── JobCard.jsx            # Job card component
│   │   ├── JobList.jsx            # Job list wrapper
│   │   ├── JobFilter.jsx          # Filter sidebar
│   │   └── ApplyForm.jsx          # Application form
│   └── admin/
│       ├── JobForm.jsx            # Job creation form
│       └── AdminJobTable.jsx      # Job management table
├── services/
│   └── api.js                     # API service calls
├── hooks/
│   └── useJobs.js                 # Custom hook for jobs
├── lib/
│   └── validators.js              # Validation functions
├── styles/
├── package.json
├── next.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Features

### User Features
- **Home Page**: Hero section, job categories, featured jobs, latest jobs
- **Job Browsing**: View all job listings
- **Search & Filter**: Search by title/company, filter by category and location
- **Job Details**: View full job information
- **Apply**: Submit applications with resume link and cover note

### Admin Features
- **Add Jobs**: Create new job listings
- **Manage Jobs**: View all posted jobs
- **Delete Jobs**: Remove job listings

## Environment Variables

- `NEXT_PUBLIC_API_BASE_URL` - Backend API base URL (default: http://localhost:5000/api)

## API Integration

The frontend communicates with the backend API through Axios. All API calls are centralized in `services/api.js`.

### Available Functions

- `fetchJobs()` - Get all jobs
- `fetchJobById(id)` - Get job by ID
- `createJob(data)` - Create a new job
- `deleteJob(id)` - Delete a job
- `submitApplication(data)` - Submit an application

## Development

Start the development server with hot reload:
```bash
npm run dev
```

Lint the code:
```bash
npm run lint
```

## Responsive Design

The application is fully responsive using Tailwind CSS with mobile-first approach:
- Mobile (default)
- Tablet (md: 768px)
- Desktop (lg: 1024px)

## Notes

- Input validation is performed on both client and server side
- Form errors are displayed with user-friendly messages
- Loading states are shown during async operations
- Error handling with try-catch blocks
