# Smart Hostel Management — Frontend (React + Vite)

This is the **React frontend** for the Smart Hostel Management System.

👉 **For full project documentation, see the [root README](../README.md).**

---

## Running the Frontend

```bash
npm install
npm run dev        # http://localhost:5173
```

> On Windows PowerShell: `cmd /c "npm run dev"`

The frontend expects the backend to be running on `http://localhost:5000`.  
API calls are proxied automatically via `vite.config.js`.

---

## Key Pages

| Page             | Route          | Who can access          |
|------------------|----------------|-------------------------|
| Login            | `/login`       | Everyone                |
| Register         | `/register`    | Everyone                |
| Dashboard        | `/`            | All logged-in users     |
| Complaints List  | `/complaints`  | All logged-in users     |
| New Complaint    | `/new-complaint` | Students              |
| Hostel Records   | `/hostel-records` | Warden, Admin        |
| Manage Users     | `/admin/users` | Admin only              |
