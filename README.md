# Course Material Repository

A full-stack, role-based university material platform built with Express, MongoDB, and vanilla HTML/CSS/JavaScript.

## Free local setup

1. Create a free MongoDB Atlas database, or run MongoDB locally.
2. Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI` and a strong `JWT_SECRET`. Set `FACULTY_INVITE_CODE` to provision faculty safely.
3. Install and start:

```bash
npm --prefix backend install
npm run dev
```

Visit `http://localhost:5000`. Local development files are stored in `backend/uploads`; do not use this mode in production.

## Production deployment on free tiers

- **Database:** MongoDB Atlas M0 free cluster.
- **Static/API host:** Render or Railway free tier (set the `backend` directory as root).
- **Files:** Configure Cloudinary or S3 compatible object storage in a production deployment. The present local storage adapter makes development free and functional; replace it with a Cloudinary/S3 adapter before handling real university files.

Set `CLIENT_URL`, `MONGODB_URI`, `JWT_SECRET`, and `FACULTY_INVITE_CODE` in your host environment. The health check is `GET /api/health`.

## API

Authentication: `/api/auth/register`, `/login`, `/me`, `/logout`  
Courses: `/api/courses`  
Enrollment: `/api/enrollments`, `/my-courses`  
Materials: `/api/materials`, `/upload`, `/:id/download`, `/feedback/:id`  
Dashboards: `/api/dashboard/faculty`, `/api/dashboard/student`  
Profile: `/api/users/profile`, `/change-password`

All protected calls require `Authorization: Bearer <JWT>`.
