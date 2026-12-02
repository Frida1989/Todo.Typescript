# My Todo List

A full-stack Todo application I built as a school project using React, TypeScript, Node.js, Express and SQLite.

The goal was to build a simple and user-friendly app where users can organize their daily tasks. I also wanted to explore working with APIs, databases, automated testing and deployment.

For the design, I worked with a soft **Claymorphism / Neumorphism** style, using neutral colors, rounded shapes and soft shadows.

## Live Demo
https://my-t0do-app.netlify.app/

Frontend deployed on **Netlify** and backend deployed on **Render**.

*Note: The free Render service may take some time to start after inactivity. The SQLite database is stored on temporary storage, so saved todos may be reset when the backend restarts or is redeployed.*

## Features

- Add a new Todo with a required title and optional description
- View all Todos
- Mark Todos as completed or active
- Delete Todos
- Edit Todo title and description
- Search Todos by title
- Filter Todos by All, Completed and Active
- Sort Todos by completion status
- Save Todos in a SQLite database
- Responsive design

## Tech Stack

**Frontend**
- React
- TypeScript
- Vite
- React Router
- CSS

**Backend**
- Node.js
- Express.js
- SQLite
- REST API

**Testing & Deployment**
- Vitest
- React Testing Library
- GitHub Actions (CI)
- Netlify (Frontend)
- Render (Backend)

## Getting Started

Clone the repository and install dependencies.

### Backend

```bash
cd backend
npm install
npm start
```

The backend runs locally at `http://localhost:3000`.

### Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs locally using Vite.

For the production API URL, the frontend uses the environment variable `VITE_API_URL`.

## Testing

The project uses **Vitest** and **React Testing Library**.

Three unit tests cover:
- Deleting the correct Todo
- Marking the correct Todo as completed
- Adding a new Todo

Run the tests:

```bash
cd frontend
npx vitest run
```

Check the production build:

```bash
npm run build
```

## CI/CD

I configured **GitHub Actions** to run automatically when changes are pushed to the `main` branch.

The CI workflow:

1. Installs the project dependencies
2. Runs the unit tests
3. Builds the frontend

The frontend is connected to GitHub through **Netlify**, which automatically deploys new changes from `main`.

The backend is hosted separately on **Render**.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/todos` | Get all Todos |
| GET | `/api/todos/:id` | Get one Todo |
| POST | `/api/todos` | Create a Todo |
| PUT | `/api/todos/:id` | Update a Todo |
| DELETE | `/api/todos/:id` | Delete a Todo |

## What I Learned

During this project, I practiced:

- Building reusable React components with TypeScript
- Managing state using `useState` and `useEffect`
- Passing data and functions through props
- Connecting a frontend to a REST API
- Working with Express and SQLite
- Handling asynchronous API requests
- Writing unit tests
- Using Git branches and pull requests
- Setting up CI with GitHub Actions
- Deploying a full-stack application
- Debugging deployment errors and checking API requests with browser DevTools

This project helped me better understand how the frontend, backend and database work together in a real application.

## Future Improvements

- Improve error handling and user feedback
- Add more unit tests for Edit, Search and Filter
- Add persistent database hosting

---

Built as part of my Frontend Developer studies.
