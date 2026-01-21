# Task API

Simple REST API for managing tasks built with Express.js.

## Installation

```bash
npm install
```

## Usage

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### GET /
Get all tasks

**Response:** `200 OK`
```json
[
  { "id": 1, "name": "Task name", "isCompleted": false }
]
```

### POST /
Create a new task

**Request Body:**
```json
{
  "name": "Task name",
  "isCompleted": false
}
```

**Response:** `201 Created`
```json
{
  "id": 1,
  "name": "Task name",
  "isCompleted": false
}
```

### PUT /:id
Update a task

**Request Body:** (all fields optional)
```json
{
  "name": "Updated name",
  "isCompleted": true
}
```

**Response:** `200 OK`
```json
{
  "id": 1,
  "name": "Updated name",
  "isCompleted": true
}
```

## Error Responses

- `400 Bad Request` - Invalid input data
- `404 Not Found` - Task not found
