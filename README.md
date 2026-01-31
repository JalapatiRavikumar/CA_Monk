# Job Application Portal (CA Monk)

A full-stack Job Application Portal built with MongoDB, Express, React, and Node.js.

## Features
- **User Authentication**: JWT-based auth for Candidates and Recruiters.
- **Job Feed**: Browse and search jobs with filters (keyword, location, type).
- **Saved Jobs**: Candidates can bookmark jobs to apply later.
- **Application Tracking**: Candidates can track their applications, and Recruiters can manage candidate statuses.
- **Responsive Dashboard**: Dedicated views for both recruiters and candidates.

## Tech Stack
- **Frontend**: React, TypeScript, Vite, Framer Motion, Lucide React, Axios.
- **Backend**: Node.js, Express, TypeScript, Mongoose, JWT, Bcrypt.
- **Database**: MongoDB.

## Setup Instructions

### Backend
1. Navigate to `backend/`
2. Install dependencies: `npm install`
3. Create a `.env` file with `MONGO_URI` and `JWT_SECRET`.
4. Run in dev mode: `npm run dev`

### Frontend
1. Navigate to `frontend/`
2. Install dependencies: `npm install`
3. Run in dev mode: `npm run dev`
