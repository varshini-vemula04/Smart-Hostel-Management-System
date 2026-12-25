# Smart Hostel Management & Complaint Automation System

A full-stack hostel management platform designed to streamline complaint resolution, maintenance operations, and hostel administration through a centralized, role-based system.

Built using the MERN stack, the application enables students, wardens, maintenance staff, and administrators to collaborate through a structured complaint management workflow, reducing manual intervention and improving operational transparency.

## Key Features

- **Role-Based Access Control:** Dedicated access permissions for students, wardens, maintenance staff, and administrators.
- **Complaint Management:** Submit, track, assign, and resolve hostel complaints through a structured ticketing system.
- **Maintenance Assignment:** Assign complaints to maintenance personnel based on their area of expertise.
- **Administrative Approval:** Approval-based registration for privileged user accounts.
- **Hostel Records Management:** Centralized management of student and room records.
- **Automated Status Updates:** Periodic complaint synchronization at 30-second intervals.
- **Authentication and Authorization:** JWT-based authentication, password hashing, and protected API routes.
- **Theme Support:** Light and dark mode interfaces.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| API Communication | Axios, REST APIs |
| Icons | Lucide React |

## System Architecture

The application follows a client-server architecture with independent frontend and backend components.

```text
React Frontend
      |
      | HTTP / REST API
      v
Express.js Backend
      |
      | Authentication & Authorization
      v
Controllers and Business Logic
      |
      | Mongoose ODM
      v
MongoDB Database
```

The frontend handles user interaction and role-specific dashboards, while the backend manages authentication, authorization, complaint processing, and database operations.

## User Roles and Permissions

| Functionality | Student | Warden | Maintenance | Admin |
|---|---|---|---|---|
| Submit complaints | Yes | No | No | No |
| View complaints | Own | All | Assigned | All |
| Assign complaints | No | Yes | No | Yes |
| Update complaint status | No | Yes | Assigned | Yes |
| View hostel records | No | Yes | No | Yes |
| Manage hostel records | No | No | No | Yes |
| Approve user accounts | No | No | No | Yes |
| Manage users | No | No | No | Yes |

Student accounts are activated upon registration. Privileged accounts require administrative approval before accessing the system.

## Complaint Resolution Workflow

```text
Student submits complaint
           |
           v
          OPEN
           |
           v
Warden / Admin reviews complaint
           |
           v
Assigned to maintenance staff
           |
           v
      IN PROGRESS
           |
           v
Maintenance staff resolves complaint
           |
           v
        RESOLVED
```

Wardens and administrators can also update complaint statuses directly when maintenance assignment is not required.

## Project Structure

```text
hostel-management/
|
|-- client/
|   |-- public/
|   |-- src/
|   |   |-- components/
|   |   |-- context/
|   |   |-- pages/
|   |   `-- index.css
|   |-- index.html
|   |-- eslint.config.js
|   |-- postcss.config.js
|   |-- tailwind.config.js
|   |-- vite.config.js
|   |-- package.json
|   `-- package-lock.json
|
|-- server/
|   |-- config/
|   |-- controllers/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- list-users.js
|   |-- test_delete.js
|   |-- server.js
|   |-- package.json
|   `-- package-lock.json
|
|-- .gitignore
`-- README.md
```

## Getting Started

### Prerequisites

Ensure the following are installed:

- Node.js (22.12+ recommended)
- npm
- MongoDB Community Server or MongoDB Atlas
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/varshini-vemula04/Smart-Hostel-Management-System.git
cd Smart-Hostel-Management-System
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server` directory.

```env
MONGO_URI=mongodb://127.0.0.1:27017/hostel_db
PORT=5000
JWT_SECRET=replace_with_a_secure_random_secret
```

Use a valid MongoDB connection URI and a strong JWT secret.

Environment variables are excluded from version control to prevent exposure of sensitive credentials.

### 4. Install Frontend Dependencies

Open a separate terminal from the project root.

```bash
cd client
npm install
```

### 5. Start the Application

**Terminal 1 — Backend**

```bash
cd server
npm run dev
```

Backend: `http://localhost:5000`

**Terminal 2 — Frontend**

```bash
cd client
npm run dev
```

Frontend: `http://localhost:5173`

Run both commands from the project root in separate terminals. Ensure MongoDB is running before starting the backend.

## API Reference

### Authentication

Base path: `/api/auth`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register a new user |
| POST | `/login` | Authenticate user and issue JWT |
| GET | `/profile` | Retrieve authenticated user profile |

### Complaint Management

Base path: `/api/complaints`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Submit a complaint |
| GET | `/` | Retrieve role-specific complaints |
| POST | `/:id/assign` | Assign complaint to maintenance staff |
| PUT | `/:id/status` | Update complaint status |

### User Management

Base path: `/api/users`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve approved users |
| GET | `/pending` | Retrieve pending registrations |
| PUT | `/:id/approve` | Approve user registration |
| DELETE | `/:id/reject` | Reject pending registration |
| PUT | `/:id/role` | Update user role |
| PUT | `/:id/speciality` | Update maintenance speciality |
| DELETE | `/:id` | Delete user account |

Protected endpoints require authentication and appropriate role-based permissions.

## Security and Access Management

- JWT-based session authentication.
- Password hashing using bcrypt.
- Role-based authorization middleware.
- Protected administrative endpoints.
- Approval-based access for privileged accounts.
- Environment-based configuration for sensitive credentials.

## Future Enhancements

- Real-time complaint updates using WebSockets.
- Email and push notifications for complaint status changes.
- Complaint prioritization based on urgency.
- Analytics dashboard for maintenance performance.
- Complaint resolution time tracking.
- Feedback and rating system for resolved complaints.
- Cloud deployment and containerization.

## Project Objective

The project addresses inefficiencies in traditional hostel complaint management, where complaints are often communicated manually and lack proper tracking or accountability.

By digitizing complaint submission, maintenance assignment, and administrative operations, the system provides a more organized, transparent, and scalable approach to hostel management.
