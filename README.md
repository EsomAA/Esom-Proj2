# Therapy Management System

A full-stack web application for managing therapists, clients and
therapy sessions, developed as a university project at Maynooth
University.

## Features

- Therapist, client and session management
- React-based user interface
- REST API built with Express.js
- MySQL database integration
- Environment-based database configuration

## Tech Stack

| Frontend          | Backend             | Database |
|-------------------|---------------------|----------|
| React, JavaScript | Node.js, Express.js | MySQL    |

## Project Structure

``` text
Esom-Proj2/
├── backend/
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── therapy1/
│   ├── public/
│   ├── src/
│   └── package.json
├── .gitignore
└── README.md
```

## Getting Started

### Clone the repository

``` bash
git clone https://github.com/EsomAA/Esom-Proj2.git
cd Esom-Proj2
```

### Backend

``` bash
cd backend
npm ci
```

Create a `.env` file using `.env.example` as a reference and supply
valid MySQL credentials. Start the server:

``` bash
node server.js
```

The backend runs at `http://localhost:5001`.

### Frontend

Open a separate terminal from the project root:

``` bash
cd therapy1
npm ci
npm start
```

The frontend runs at `http://localhost:3000`.

## Database Requirements

A compatible MySQL database with therapist, client and session tables is
required. The frontend has been tested locally, but full database
functionality has not been verified due to an authentication issue with
the original university database.

## Future Improvements

- Responsive interface
- User authentication and input validation
- Local database setup with sample data
- Automated testing

## Author

**Esom Agumadu** — Computer Science and Software Engineering, Maynooth
University.
