# Book Library — Angular + Node.js + MongoDB

Angular-only frontend with a shared Express/Mongoose backend. The React frontend has been removed.

## Requirements
- Node.js 20+
- npm
- MongoDB running locally, or a MongoDB Atlas connection string

## Start the backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
API: `http://localhost:5000`
Health check: `http://localhost:5000/api/health`

## Start Angular
Open another terminal:
```bash
cd frontend-angular
npm install
npm start
```
Open `http://localhost:4200`.

## Features
- List and search books by title, author, ISBN, and category
- Add, edit, and delete books
- View total titles, available copies, and category count
- Shared MongoDB persistence through the Express API

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/books` | List books (`?search=term` supported) |
| GET | `/api/books/:id` | Get a book |
| POST | `/api/books` | Create a book |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |
| GET | `/api/health` | Health check |

Example request body:
```json
{
  "title": "The Pragmatic Programmer",
  "author": "Andrew Hunt",
  "isbn": "9780201616224",
  "category": "Technology",
  "publishedYear": 1999,
  "copies": 3,
  "availableCopies": 3,
  "description": "A practical guide to software craftsmanship."
}
```

## Notes
This is a basic CRUD learning project. Authentication, members, issue/return workflows, automated tests, rate limiting, and production hardening are not included yet. Add those before exposing it publicly.

Dockerfiles, Docker Compose, and Kubernetes manifests are intentionally omitted so you can create them as a DevOps exercise.
