# 🏠 Smart Hostel Management & Complaint Automation System

A full-stack web application for managing hostel operations, built with the **MERN stack** (MongoDB, Express, React, Node.js). The system supports role-based access control, complaint ticketing, maintenance assignment, and student/room management — all unified under a clean, modern, dark-mode ready interface.

---

## 📋 Table of Contents

- [Features](#-features)
- [UI & UX Architecture](#-ui--ux-architecture)
- [Tech Stack](#-tech-stack)
- [Roles & Permissions](#-roles--permissions)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [First-Time Admin Setup](#-first-time-admin-setup)
- [API Overview](#-api-overview)
- [Complaint Workflow](#-complaint-workflow)

---

## ✨ Features

- 🔐 **Role-Based Authentication** — Student, Warden, Maintenance Staff, Admin
- 📋 **Complaint Ticketing System** — Submit, track, assign, and resolve complaints
- 👷 **Maintenance Assignment** — Assign complaints to the right staff by speciality
- ✅ **Admin Approval Workflow** — Privileged accounts (Warden, Maintenance, Admin) require Admin approval before login
- 🏠 **Hostel Records** — Room and student record management
- 🔄 **Auto-Refresh** — Complaints page auto-polls every 30 seconds
- 🔒 **JWT Authentication** — Secure token-based sessions (30-day expiry)

---

## 🎨 UI & UX Architecture

The application has been heavily refined to feature a state-of-the-art flat UI design with strict theme isolation:

- **Bulletproof Dark Mode:** Features a decoupled CSS architecture. Tailwind's standard `dark:` media queries are completely bypassed on the Auth pages in favor of manual `.dark` CSS overrides in `index.css`. This prevents the user's Operating System theme from accidentally "leaking" into the application's light mode.
- **Clean Dashboards:** The main dashboard features a floating left sidebar with a bottom-anchored Logout button, and an uncluttered top navigation bar for maximum workspace visibility.
- **Muted Aesthetics:** Status indicators (Open, In Progress, Resolved) use soft, muted color palettes (Rose, Amber, Emerald) and pill-shaped badges instead of harsh block colors.
- **Modern Auth Cards:** Login and Register pages use explicit hex-enforced white backgrounds (`bg-[#ffffff]`), soft input fields (`bg-[#f1f5f9]`), and custom soft drop shadows (`shadow-[0_10px_25px_rgba(0,0,0,0.08)]`) with precision `12px` border radii.

---

## 🛠 Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 19, Vite, Tailwind CSS        |
| Backend    | Node.js, Express 5                  |
| Database   | MongoDB + Mongoose                  |
| Auth       | JWT (JSON Web Tokens) + bcrypt      |
| Icons      | Lucide React                        |
| HTTP       | Axios                               |

---

## 👥 Roles & Permissions

| Role          | Register | Login | Complaints | Manage Users | Hostel Records |
|---------------|----------|-------|------------|--------------|----------------|
| **Student**   | ✅ Instant | ✅ | Submit own | ❌ | ❌ |
| **Warden**    | ⏳ Pending | After approval | View all, assign, resolve | ❌ | View |
| **Maintenance** | ⏳ Pending | After approval | View assigned only, mark resolved | ❌ | ❌ |
| **Admin**     | ⏳ Pending* | After approval | View all, full control | ✅ Full | ✅ Full |

> *The very first Admin must be created using the seed script. See [First-Time Admin Setup](#-first-time-admin-setup).

---

## 📁 Project Structure

```
hostel_management/
├── client/                  # React frontend (Vite)
│   ├── src/
│   │   ├── components/      # UI components (Navbar, Layout, ThemeToggle, etc.)
│   │   ├── context/         # AuthContext — global auth state
│   │   ├── pages/           # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ComplaintList.jsx
│   │   │   ├── HostelRecords.jsx
│   │   │   └── AdminUsers.jsx
│   │   └── index.css        # Global CSS & Dark Mode theme isolation overrides
│   └── tailwind.config.js   # Tailwind configuration (darkMode: 'class')
│
├── server/                  # Express backend
│   ├── config/
│   │   └── db.js            # MongoDB connection
│   ├── controllers/         # Route handlers
│   ├── middleware/          # JWT protect + role authorize
│   ├── models/              # Mongoose Schemas (User, Complaint, Room, etc.)
│   ├── routes/              # Express API routers
│   ├── seed-admin.js        # First-time admin bootstrapping script
│   └── server.js            # App entry point
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/try/download/community) (local or Atlas)

### 1. Install dependencies

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Set up environment variables

Create `server/.env`:

```env
MONGO_URI=mongodb://127.0.0.1:27017/hostel_db
PORT=5000
JWT_SECRET=your_super_secret_key_here
```

### 3. Create the first Admin account

> ⚠️ **Do this before starting the server for the first time.**

```bash
cd server
node seed-admin.js
```

### 4. Start the development servers

Open **two terminal windows**:

**Terminal 1 — Backend:**
```bash
cd server
npm run dev        # starts on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev        # starts on http://localhost:5173
```

---

## 🔑 First-Time Admin Setup

Because the Admin approval workflow requires an existing Admin, the **very first Admin** cannot self-register through the UI. 
Run the seed script (`node seed-admin.js`) to bypass the pending approval queue and inject the primary Super Admin directly into the database.

Once logged in as Admin, go to **Manage Users** to:
- Approve or reject pending Warden/Maintenance/Admin registrations
- Set specialities for Maintenance staff (Electrical, Plumbing, AC, etc.)
- Delete or manage accounts

---

## 📡 API Overview

### Auth — `/api/auth`

| Method | Endpoint        | Access  | Description              |
|--------|-----------------|---------|--------------------------|
| POST   | `/register`     | Public  | Register a new user      |
| POST   | `/login`        | Public  | Login and get JWT token  |
| GET    | `/profile`      | Private | Get logged-in user info  |

### Complaints — `/api/complaints`

| Method | Endpoint          | Access                  | Description                     |
|--------|-------------------|-------------------------|---------------------------------|
| POST   | `/`               | Student                 | Submit a new complaint          |
| GET    | `/`               | All roles               | Get complaints (filtered by role) |
| POST   | `/:id/assign`     | Warden, Admin           | Assign complaint to staff       |
| PUT    | `/:id/status`     | Warden, Admin, Maintenance | Update complaint status      |

### Users — `/api/users`

| Method | Endpoint            | Access | Description                    |
|--------|---------------------|--------|--------------------------------|
| GET    | `/`                 | Warden, Admin | List approved users     |
| GET    | `/pending`          | Admin  | List pending approvals         |
| PUT    | `/:id/approve`      | Admin  | Approve a pending user         |
| DELETE | `/:id/reject`       | Admin  | Reject and delete a pending user |
| PUT    | `/:id/role`         | Admin  | Change a user's role           |
| PUT    | `/:id/speciality`   | Admin  | Set Maintenance staff speciality |
| DELETE | `/:id`              | Admin  | Delete a user                  |

---

## 🔄 Complaint Workflow

```
Student submits complaint
         │
         ▼
    Status: OPEN
         │
         ▼
Warden/Admin sees it
   ├── Assigns to Maintenance staff ──► Status: IN PROGRESS
   │        │
   │        ▼
   │   Maintenance staff sees assigned complaint
   │   Adds notes + marks resolved ──► Status: RESOLVED
   │
   └── Marks In Progress / Resolved directly (for mess, security issues)
```

---

*Built with ❤️ — Smart Hostel Management System*
