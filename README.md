# Task Manager — Full Stack Web Application

A full-stack Task Manager built with **React**, **Node.js / Express**, and **MongoDB**.

---

## Features

- **Dashboard** — view all tasks sorted by latest created first
- **Add / Edit / Delete** tasks with a modal form
- **Toggle status** between Pending and Completed (one click)
- **Visual indicators** — green badge + strikethrough title for completed tasks
- **Real-time search** — filter tasks by title or description instantly
- Stats bar showing total / pending / completed counts
- Toast notifications for all actions
- Fully responsive layout (Tailwind CSS v4)

---

## Tech Stack

| Layer    | Technology                          |
| -------- | ----------------------------------- |
| Frontend | React 18, Vite, Tailwind CSS v4     |
| Backend  | Node.js, Express.js                 |
| Database | MongoDB, Mongoose                   |
| Icons    | Heroicons v2                        |
| Toasts   | react-hot-toast                     |

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/try/download/community) running locally **or** a [MongoDB Atlas](https://cloud.mongodb.com/) connection string

---

## Project Structure

```
task_manager/
├── client/           # React (Vite) frontend — port 5173
│   └── src/
│       ├── api/          taskApi.js
│       ├── components/   TaskCard, TaskForm, SearchBar, StatusBadge
│       ├── hooks/        useTasks.js
│       └── pages/        Dashboard.jsx
├── server/           # Express backend — port 5000
│   ├── config/       db.js
│   ├── controllers/  taskController.js
│   ├── middleware/   errorHandler.js
│   ├── models/       Task.js
│   ├── routes/       taskRoutes.js
│   └── server.js
├── .gitignore
└── README.md
```

---

## Setup & Installation

### 1. Clone the repository

```bash
git clone <repo-url>
cd task_manager
```

### 2. Configure environment variables

```bash
# Inside server/
cp server/.env.example server/.env
```

Edit `server/.env`:

```env
MONGO_URI=mongodb://localhost:27017/taskmanager
PORT=5000
```

### 3. Install server dependencies

```bash
cd server
npm install
```

### 4. Install client dependencies

```bash
cd ../client
npm install
```

---

## Running the Application

Open **two terminals**:

**Terminal 1 — Backend**

```bash
cd server
npm run dev        # starts nodemon on http://localhost:5000
```

**Terminal 2 — Frontend**

```bash
cd client
npm run dev        # starts Vite dev server on http://localhost:5173
```

Open your browser at **http://localhost:5173**

> The Vite dev server proxies all `/api/*` requests to `http://localhost:5000`, so no CORS configuration is needed during development.

---

## API Reference

| Method | Endpoint           | Description              |
| ------ | ------------------ | ------------------------ |
| GET    | `/api/tasks`       | Get all tasks (supports `?search=` query param) |
| POST   | `/api/tasks`       | Create a new task        |
| PUT    | `/api/tasks/:id`   | Update a task            |
| DELETE | `/api/tasks/:id`   | Delete a task            |
| GET    | `/api/health`      | Server health check      |

### Task Schema

```json
{
  "title":       "string (required, max 200)",
  "description": "string (optional, max 1000)",
  "status":      "Pending | Completed",
  "createdAt":   "Date"
}
```

---

## Production Build

```bash
cd client
npm run build      # outputs to client/dist/
```

Serve `client/dist/` with any static host (Netlify, Vercel, Nginx, etc.) and point `MONGO_URI` to a cloud MongoDB instance.

---

## License

MIT
