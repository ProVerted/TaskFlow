# TaskFlow - Task & Productivity Manager

A full-stack task management application with drag-and-drop Kanban board, built with React and Node.js.

## Features

- 🔐 User Authentication (JWT)
- ✅ Create, Edit, Delete Tasks
- 🎯 Priority Levels (Low, Medium, High)
- 📊 Drag-and-Drop Kanban Board
- 🏷️ Task Tags
- 📅 Due Dates
- 🌙 Dark Mode
- 📱 Responsive Design

## Tech Stack

**Frontend:**
- React
- React Router
- Axios
- DnD Kit (Drag and Drop)
- React Toastify

**Backend:**
- Node.js
- Express
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

4. Start the server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the application:
```bash
npm start
```

4. Open http://localhost:3000 in your browser

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## Screenshots

(Add screenshots of your app here after deployment)

## License

MIT

## Author

Your Name - [Your GitHub Profile](https://github.com/yourusername)
