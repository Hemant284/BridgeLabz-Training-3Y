# Student Result Management System

A beginner-friendly React CRUD app for student name, section, marks, and grade. It uses `useState` for state, Fetch API for requests, and JSON Server as the backend. Data is loaded only when the user clicks **Load Students**; there is no `useEffect`.

## Run locally

Open two terminals in this project folder.

```sh
npm install
```

Terminal 1 — start the API:

```sh
npm run server
```

Terminal 2 — start React:

```sh
npm start
```

The app runs at `http://localhost:3000` and JSON Server at `http://localhost:3001`. After adding, editing, or deleting a record, use **Load Students** to fetch the latest data.
