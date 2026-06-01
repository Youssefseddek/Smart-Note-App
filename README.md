# Smart Note App

A Node.js application for managing notes with user authentication.

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB
- npm

### Installation & Running

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file with required variables:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-note-app
JWT_SECRET=your_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

3. Start the server:

```bash
npm start
```

The app will run on `http://localhost:5000`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with token
- `PATCH /api/auth/upload-profile-pic` - Upload user profile picture

### Notes

- `GET /api/notes` - Get all user notes
- `POST /api/notes` - Create a new note
- `DELETE /api/notes/:id` - Delete a note
