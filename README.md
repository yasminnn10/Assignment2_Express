# Assignment 2 – Movie REST API

## Project Description

This project is a RESTful API built with Node.js and Express.js for managing a movie database.

The API allows users to create, read, update, filter, and delete movies.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- JSON
- Postman

## Project Structure

```text
Assignment2_Express/
│
├── data/
│   └── movies.json
│
├── postman/
│   └── Assignment2_Movie_API.postman_collection.json
│
├── src/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   └── server.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation

1. Clone the repository:

```bash
git clone https://github.com/yasminnn10/Assignment2_Express.git
```

2. Navigate to the project folder:

```bash
cd Assignment2_Express
```

3. Install dependencies:

```bash
npm install
```

## Running the Application

Start the server:

```bash
npm start
```

The server runs on:

```text
http://localhost:3000
```

## API Endpoints

Base URL: `http://localhost:3000/api/movies`

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/movies | Get all movies |
| GET | /api/movies/:id | Get a movie by ID |
| GET | /api/movies?genre=Action | Filter movies by genre |
| POST | /api/movies | Create a new movie |
| PUT | /api/movies/:id | Replace a movie |
| PATCH | /api/movies/:id | Update a movie |
| DELETE | /api/movies/:id | Delete a movie |

## Middleware

The project includes middleware for:

- Generating unique Request IDs.
- Logging HTTP requests.
- Validating movie data.
- Handling errors.
- Handling requests for non-existing routes.

## Testing

The API was tested using Postman.

The Postman collection is located in the `postman/` directory.

## Author

Yasmina

Astana IT University