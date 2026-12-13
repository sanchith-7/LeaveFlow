# LeaveFlow – Employee Leave Management System

## Overview
LeaveFlow is a full-stack Employee Leave Management System developed using the MERN stack. It simplifies leave applications, employee management, and approval workflows through separate Employee and Administrator dashboards.

## Features

### Employee
- Employee registration and login
- Apply for leave
- View available leave balance
- Track leave application status
- View leave history
- Cancel pending leave requests

### Administrator
- Secure administrator login
- Admin dashboard with statistics
- View registered employees
- View all leave requests
- Approve or reject leave applications
- Monitor leave request distribution

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Backend | Node.js |
| Server | Express.js |
| Database | MongoDB |
| Authentication | JWT |
| Password Security | bcryptjs |
| UI | Bootstrap, CSS, Lucide React |
| Charts | Recharts |
| API Testing | Postman |

## Project Structure

```text
LeaveFlow/
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file with the following variables:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/LeaveFlow
JWT_SECRET=your_secret_key
ADMIN_NAME=LeaveFlow Admin
ADMIN_EMAIL=admin@leaveflow.com
ADMIN_PASSWORD=your_admin_password
```

Start the backend:

```bash
npm start
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite.

## Future Enhancements
- Email notifications
- Leave calendar integration
- Business-day leave calculations
- Advanced analytics and reporting
- Deployment to cloud hosting

## Project Purpose
Developed as an academic full-stack web development project to demonstrate frontend development, REST API integration, database management, authentication, and role-based access control.