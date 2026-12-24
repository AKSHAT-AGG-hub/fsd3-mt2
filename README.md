# Campus Facility Complaint Management System

Full Stack Development (MT2 Practical Examination) — Repository: `fsd3-mt2`

**Student:** Akshat Agarwal  
**Roll Number:** 2500320100136

## Live Deployment & Repository Links
| Resource | URL |
| -------- | --- |
| **GitHub Repository** | https://github.com/AKSHAT-AGG-hub/fsd3-mt2 |
| **Frontend (Render Static Site)** | https://fsd3-mt2-frontend-mbld.onrender.com |
| **Backend API (Render Web Service)** | https://fsd3-mt2-backend-mbld.onrender.com |
| **API Health Check** | https://fsd3-mt2-backend-mbld.onrender.com/api/health |
| **Dashboard API** | https://fsd3-mt2-backend-mbld.onrender.com/api/dashboard |
| **Complaints API** | https://fsd3-mt2-backend-mbld.onrender.com/api/complaints |

> **Status:** Both the Render frontend and backend (connected to MongoDB Atlas `CampusComplaintDB`) are **live and verified end-to-end**. On Render's free tier, the backend sleeps after inactivity and may take ~30–50 seconds to wake on the first request.

## Screenshots

### 1. Dashboard
![Dashboard](./screenshots/01-dashboard.png)

### 2. Submit Complaint
![Submit Complaint](./screenshots/02-submit-complaint.png)

### 3. All Complaints (Search, Filter & Inline Status Management)
![All Complaints](./screenshots/03-all-complaints.png)

### 4. Complaint Details & Status Update
![Complaint Details](./screenshots/04-complaint-details.png)

## Technology Stack
- **Frontend:** React.js (Vite), React Router, Fetch API
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (`CampusComplaintDB`, collection: `complaints`), Mongoose

## Project Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ComplaintForm.jsx
│   │   │   ├── ComplaintList.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── SubmitComplaint.jsx
│   │   │   ├── Complaints.jsx
│   │   │   └── ComplaintDetails.jsx
│   │   ├── services/
│   │   │   ├── complaint.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Complaint.js
│   ├── controllers/
│   │   ├── complaint.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── complaint.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── screenshots/
│   ├── 01-dashboard.png
│   ├── 02-submit-complaint.png
│   ├── 03-all-complaints.png
│   └── 04-complaint-details.png
├── render.yaml
├── .gitignore
└── README.md
```

## Features
- **Dashboard:** Displays total, pending, in-progress, and resolved complaint counts with a resolution breakdown bar.
- **Submit Complaint:** Validated form supporting `studentName`, `rollNumber`, `email`, `category`, `location`, and `description`. Every new complaint starts with status `Pending`.
- **All Complaints:** Lists all complaints, search by roll number, filter by category and status, quick inline status updates, and delete with confirmation.
- **Complaint Details:** Shows complete complaint details including timestamps (`createdAt`, `updatedAt`), status update controls (`Pending`, `In Progress`, `Resolved`), and delete action.
- **Footer:** Student name and roll number appear on every frontend page.

## Complaint Categories
`Classroom`, `Laboratory`, `Library`, `Washroom`, `Electricity`, `Internet`, `Other`

## REST API Endpoints

### Complaint APIs
| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| `POST` | `/api/complaints` | Submit a new complaint (status defaults to `Pending`) |
| `GET` | `/api/complaints` | Get all complaints (supports `?rollNumber=`, `?category=`, `?status=`) |
| `GET` | `/api/complaints/:id` | Get complaint details by ID |
| `PUT` | `/api/complaints/:id` | Update complaint details or status |
| `DELETE` | `/api/complaints/:id` | Delete a complaint |

### Dashboard API
| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| `GET` | `/api/dashboard` | Get `{ total, pending, inProgress, resolved }` statistics |

### Health Check
| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| `GET` | `/` | API running status |
| `GET` | `/api/health` | Health check endpoint |

## Environment Variables

### Backend (`backend/.env`)
Copy `backend/.env.example` to `backend/.env` and fill in your values:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/CampusComplaintDB?retryWrites=true&w=majority
```

### Frontend (`frontend/.env`)
Copy `frontend/.env.example` to `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

> Never commit `.env` files, `node_modules/`, or database credentials to GitHub.

## Local Setup & Run

### 1. Run Backend
```bash
cd backend
npm install
npm run dev
```
Backend runs at `http://localhost:5000`.

### 2. Run Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`.

## Deployment on Render

This repository includes a `render.yaml` Blueprint for deploying both services:

1. **Backend Web Service (`fsd3-mt2-backend-mbld`)**
   - Live URL: https://fsd3-mt2-backend-mbld.onrender.com
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Health Check Path: `/api/health`
   - Environment Variables: `MONGO_URI` (MongoDB Atlas connection string), `NODE_ENV=production`
   - Optional: `FRONTEND_URL` (comma-separated allowed origins; leave empty to allow all origins)
   - **MongoDB Atlas Prerequisite:** Under **Security → Network Access**, add `0.0.0.0/0` (Allow Access from Anywhere) so Render's outbound IPs can reach your cluster.
2. **Frontend Static Site (`fsd3-mt2-frontend-mbld`)**
   - Live URL: https://fsd3-mt2-frontend-mbld.onrender.com
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
   - Environment Variables: `VITE_API_URL=https://fsd3-mt2-backend-mbld.onrender.com/api`
   - Redirect/Rewrite Rule: `/*` → `/index.html` (Rewrite) for client-side React Router paths.

## GitHub Submission Checklist
1. Initialize Git in the root folder (`git init`).
2. Verify `node_modules` and `.env` are ignored by `.gitignore`.
3. Stage and commit `frontend/`, `backend/`, `README.md`, and `render.yaml`.
4. Push to GitHub repository named `fsd3-mt2`.
5. Confirm both `frontend/` and `backend/` source files appear on GitHub.
