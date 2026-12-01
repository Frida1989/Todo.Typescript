# My Todo List

A full-stack Todo application I built as a school project, mainly focusing on **React and TypeScript**.

In this project, I practiced building a frontend, connecting it to a backend API, working with a database, and writing unit tests.

For the UI, I experimented with **Claymorphism and Neumorphism**, using soft 3D shadows, pastel colors, and rounded elements. I also focused on responsive design, accessibility, and creating a simple, user-friendly experience.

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

**Testing**
- Vitest
- React Testing Library

**Tools & CI/CD**
- Git & GitHub
- GitHub Actions
- Netlify (Frontend)
- Railway (Backend)

## Features

- Add a new Todo with a required title and optional description
- View all Todos in one list
- Mark Todos as completed or incomplete
- Delete Todos
- Store Todos in a SQLite database
- Responsive UI with a soft Claymorphism and Neumorphism design

## Getting Started

Clone the repository and install the dependencies.

### Backend

```bash
cd backend
npm install
node server.js
```

The backend runs at `http://localhost:3000`.

### Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite, usually `http://localhost:5173`.

## Testing

I wrote three component tests using **Vitest and React Testing Library** to practice testing user interactions:

- Adding a new Todo
- Deleting a Todo
- Marking a Todo as completed

To run the tests:

```bash
cd frontend
npm run test
```

Or run them once:

```bash
npx vitest run
```

## CI/CD

GitHub Actions is configured to run tests and build the frontend automatically when new code is pushed to the `main` branch.

The project is being prepared for deployment using Netlify for the frontend and Railway for the backend.

## Live Demo

**Website:** Coming soon

**Backend API:** Coming soon

## What I Learned

This project helped me better understand React components, TypeScript interfaces, state management, REST APIs, SQLite, and how frontend and backend communicate.

I also gained more experience with unit testing, GitHub Actions, and designing responsive user interfaces.

## Future Improvements

- Search Todos by title
- Filter Todos by completed status
- Sort completed Todos first
- Edit existing Todos

---

*Built as part of my frontend development studies.*
