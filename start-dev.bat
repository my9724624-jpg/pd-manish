@echo off
set MONGO_URI=mongodb://localhost:27017/job-hunting-portal
set JWT_SECRET=your_jwt_secret_key_here
set NODE_ENV=development
set PORT=3002
npm run dev:backend

