# To-Do List Backend (Node.js + Express + MongoDB)

## Setup
1. Copy `.env.example` to `.env` and fill your `MONGO_URI`.
2. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Run with nodemon (dev):
   ```bash
   npm run dev
   ```
4. API base: `http://localhost:5000/api/todos`

## Available endpoints
- `GET /api/todos?q=search` - list todos (optional `q` query param)
- `POST /api/todos` - create todo `{ title, description }`
- `PUT /api/todos/:id` - update todo (body contains fields)
- `DELETE /api/todos/:id` - delete todo

## Notes
- This is a simple educational project following a controller/routes structure.
