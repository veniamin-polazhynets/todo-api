# To-Do API
REST API for a To-Do List application built with Express, PostgreSQL and Drizzle ORM.

## Description
This application is created for managing daily tasks. Users can register and manage their personal tasks by creating, updating, and deleting them. When registering, a user can either provide a login (username) or not. If not, their username will be created as 'User_<userId>'. They can change it later, if they want to. All the routes are secured and user can manage only their own tasks.

## Tech Stack
- Node.js
- TypeScript
- Express
- PostgreSQL
- Drizzle ORM

## Features
- User registration
- Login with email or login (username)
- JWT authentication
- CRUD operations for tasks
- Input validation with Zod
- Centralized error handling

## API
### Auth
- POST /auth/register
- POST /auth/login

### User (me)
- GET /me
- PUT /me
- DELETE /me

### Tasks
- POST /me/tasks
- GET /me/tasks
- PUT /me/tasks/:id
- DELETE /me/tasks/:id

## Installation
```bash
git clone https://github.com/Veniamin1411/todo-api.git
cd todo-api
yarn install
```

## Running the app
```bash
yarn dev
```

## Environment Variables
Create `.env` file in project root:

```bash
PORT=3000
DATABASE_URL=your_postgresql_database_url
SECRET_KEY=your_secret_key
```

## Roadmap
### Main Features
- [x] JWT Authorization
    - _Basic user authentication using JWT to protect routes_
- [x] Users CRUD
    - _Full CRUD operations for user accounts, including profile management and account deletion_
    - [x] Create User
    - [x] Get My Profile
    - [x] Update My Profile
    - [x] Delete My Account
- [x] Tasks CRUD
    - _Full CRUD operations for user tasks_
    - [x] Create Task
    - [x] Get Tasks
    - [x] Update Task
    - [x] Delete Task
- [x] Error Handling
    - _Centralized error handling using Express middleware and custom HTTP error classes_
- [x] Input Validation
    - _Input data validation using Zod schemas_
### Optional Features
- [ ] Swagger API documentation
- [ ] Email Verification
- [ ] Password Reset