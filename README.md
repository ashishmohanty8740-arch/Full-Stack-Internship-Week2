# Full Stack Development Internship - Week 2

This repository contains two assignments and one mini project
completed during Week 2 of my Full Stack Development Internship
at Skill Nexis.

## Project Structure

week2/
├── assignment1/
├── assignment2/
├── mini_project2/
├── .gitignore
└── README.md

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- Postman
- Git and GitHub

## Assignment 1 - To-Do List API

A RESTful API for creating and managing daily tasks
using Node.js, Express.js and MongoDB.

### Features

- Create new tasks
- Retrieve all tasks
- Retrieve individual tasks
- Update existing tasks
- Delete tasks
- MongoDB database integration
- Input validation and error handling

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get a specific task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Assignment 2 - User Authentication API

A RESTful authentication API that provides user registration,
login and protected routes using JWT authentication.

### Features

- User registration
- User login
- Password hashing using bcryptjs
- JWT token generation
- Protected user profile
- Duplicate email validation
- Input validation and error handling

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/profile | Get protected user profile |

## Mini Project - Notes App Backend

A backend application that allows authenticated users to
create, retrieve, update and delete their personal notes.

### Features

- User registration and login
- JWT-based authentication
- Password hashing
- Create, read, update and delete notes
- User-specific note management
- Protected API endpoints
- MongoDB database integration
- Input validation and error handling

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/profile | Access protected profile |

### Notes API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/notes | Create a note |
| GET | /api/notes | Get all user notes |
| GET | /api/notes/:id | Get a specific note |
| PUT | /api/notes/:id | Update a note |
| DELETE | /api/notes/:id | Delete a note |

## Installation and Setup

### Step 1: Clone the repository

Clone this repository using GitHub and open it in VS Code.

### Step 2: Navigate to a project folder

For Assignment 1:

```bash
cd assignment1
```

For Assignment 2:

```bash
cd assignment2
```

For the Mini Project:

```bash
cd mini_project2
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Configure environment variables

Create a .env file inside the selected project folder
using the provided .env.example file as a reference.

Assignment 1:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Assignment 2:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Mini Project:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRE=24h
```

### Step 5: Start the server

```bash
node server.js
```

The server will be available at:

http://localhost:5000

Run one project at a time or configure different ports
to run multiple projects simultaneously.

## API Testing

All API endpoints can be tested using Postman.

For protected routes, include the JWT token in the
Authorization header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Security

- Passwords are hashed using bcryptjs.
- Protected routes require JWT authentication.
- Users can access only their own notes.
- Sensitive credentials are stored in environment variables.
- .env files and node_modules are excluded using .gitignore.

## Learning Outcomes

- Backend development using Node.js and Express.js
- RESTful API development
- MongoDB database integration
- CRUD operations
- JWT authentication and authorization
- Password hashing and security
- Middleware implementation
- API testing using Postman
- Git and GitHub version control

## Author

**Ashish Kumar Mohanty**

B.Tech - Computer Science and Engineering

Institute of Technical Education and Research (ITER)

Siksha 'O' Anusandhan University

## Internship

- Organization: Skill Nexis
- Domain: Full Stack Development
- Week: 02
- Focus: Backend Development and Authentication