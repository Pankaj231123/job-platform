# QuickHire Backend

## Project Description

QuickHire is a simple job board application backend built with Node.js, Express, and MongoDB. It provides RESTful APIs for managing job listings and applications.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Validation**: Validator.js
- **Other**: CORS, dotenv

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

## Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with the following variables:
   ```
   MONGODB_URI=mongodb://localhost:27017/quickhire
   PORT=5000
   NODE_ENV=development
   ```

4. Start the server:
   ```bash
   npm run dev
   ```

   The server will run on `http://localhost:5000`

## API Endpoints

### Jobs

- **GET** `/api/jobs` - Get all jobs
- **GET** `/api/jobs/:id` - Get a specific job
- **POST** `/api/jobs` - Create a new job
- **PUT** `/api/jobs/:id` - Update a job
- **DELETE** `/api/jobs/:id` - Delete a job

### Applications

- **POST** `/api/applications` - Submit a job application
- **GET** `/api/applications` - Get all applications
- **GET** `/api/applications/job/:jobId` - Get applications for a specific job
- **DELETE** `/api/applications/:id` - Delete an application

## File Structure

```
backend/
├── src/
│   ├── config/
│   │   └── db.js              # Database configuration
│   ├── controllers/
│   │   ├── job.controller.js      # Job business logic
│   │   └── application.controller.js  # Application business logic
│   ├── models/
│   │   ├── job.model.js        # Job schema
│   │   └── application.model.js # Application schema
│   ├── routes/
│   │   ├── job.routes.js       # Job endpoints
│   │   └── application.routes.js # Application endpoints
│   ├── middlewares/
│   │   ├── validation.middleware.js
│   │   └── error.middleware.js
│   ├── utils/
│   │   └── apiResponse.js
│   ├── app.js                  # Express app setup
│   └── server.js               # Server entry point
├── package.json
├── .env                        # Environment variables
└── .gitignore
```

## Environment Variables

- `MONGODB_URI` - MongoDB connection string
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)

## Development

Start the development server with hot reload:
```bash
npm run dev
```

## Error Handling

All endpoints return JSON responses with the following structure:

Success:
```json
{
  "success": true,
  "message": "Success message",
  "data": {}
}
```

Error:
```json
{
  "success": false,
  "message": "Error message"
}
```

## Notes

- All inputs are validated before processing
- Email validation is done using validator.js
- URL validation for resume links
- MongoDB ObjectIds are used for relationships between jobs and applications
