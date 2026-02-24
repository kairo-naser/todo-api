(The file `d:\GIT\todo-api\README.md` exists, but is empty)
# Todo API (Minimal Node.js file-backed REST)

A small Node.js HTTP server that implements a simple file-backed TODO list. Data is persisted in `./data/tasks.json` and the app exposes minimal REST-style endpoints for CRUD operations.

## Prerequisites

- Node.js 18+ installed
- Git (optional)

## Install

1. Clone or open this repository.
2. Install dependencies:

```bash
npm install
```

## Run

Set a `PORT` in a `.env` file or in your environment (default in examples: `3000`). Start the server:

```bash
node server.js
```

You should see:

```
Server is running on port http://localhost:3000
```

## Data format

The server reads and writes JSON to `./data/tasks.json`. Each todo is expected to be an object with at least an `id` (number) and `title` (string). Example item:

```json
{
	"id": 1,
	"title": "Learn Node",
	"description": "Optional description",
	"completed": false
}
```

## Endpoints

- GET `/` — List all todos
- GET `/todos/:id` — Get todo by id
- POST `/todos/` — Create a new todo (JSON body)
- PUT `/updateTodo/:id` — Update a todo by id (JSON body)
- DELETE `/deleteTodo/:id` — Delete a todo by id

All responses are JSON and use standard HTTP status codes.

## Examples

Using curl (Linux/macOS / WSL):

Create a todo:

```bash
curl -X POST http://localhost:3000/todos/ \
	-H "Content-Type: application/json" \
	-d '{"id":5,"title":"Learn Node","description":"This is the 5th todo","completed":false}'
```

PowerShell example (Windows):

```powershell
Invoke-WebRequest -Uri "http://localhost:3000/todos/" -Method POST `
	-Body '{ "id": 5, "title": "Learn Node", "description": "This is the 5th todo list to enter from terminal", "completed": false }' `
	-ContentType "application/json"
```

Get a todo by id:

```bash
curl http://localhost:3000/todos/5
```

Update a todo:

```bash
curl -X PUT http://localhost:3000/updateTodo/5 \
	-H "Content-Type: application/json" \
	-d '{"title":"Learn Node.js","completed":true}'
```

Delete a todo:

```bash
curl -X DELETE http://localhost:3000/deleteTodo/5
```

## Troubleshooting

- JSON parse errors: Ensure the request body is valid JSON (no stray commas, correct colons and quoting). A common error is malformed JSON like `"description,:"` instead of `"description":`.
- If the server logs `Cannot read properties of undefined (reading 'writeHead')`, ensure request handlers use the outer `res` object (the codebase uses controller helpers that accept `req, res`).

## Project structure

- `server.js` — entrypoint and route dispatcher
- `controllers/` — request handlers
- `data/` — file-backed data access helpers and `tasks.json`

