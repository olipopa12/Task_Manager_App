## Entry-Level Task App

Simple full‑stack Task Manager with a React frontend and a Spring Boot backend. You can add tasks and view the list; data is held in memory during runtime (via a simple list) and resets on restart.

### Tech stack
- **Frontend**: React (Create React App)
- **Backend**: Spring Boot 3, Java 17
- **Database**: In‑memory (H2 configured; not currently used for persistence)

---

## Quick start

Run backend and frontend in two terminals.

Terminal A (backend):
```bash
cd backend
./mvnw spring-boot:run   # on Windows PowerShell: .\mvnw.cmd spring-boot:run
```
Backend runs at `http://localhost:8080`.

Terminal B (frontend):
```bash
cd frontend
npm install
npm start
```
Frontend runs at `http://localhost:3000` and talks to the backend at `http://localhost:8080`.

---

## Backend setup

### Prerequisites
- Java 17+
- Maven (or use the included wrapper `mvnw`/`mvnw.cmd`)

### Run (dev)
```bash
cd backend
./mvnw spring-boot:run   # Windows: .\mvnw.cmd spring-boot:run
```

### Notable endpoints
- `GET /tasks` — list all tasks
- `POST /tasks` — create a task, JSON body: `{ "title": string, "description": string }`
- H2 console (enabled): `http://localhost:8080/h2-console` (in‑memory DB)

### Notes
- CORS is allowed for `http://localhost:3000` in `TaskController`.
- Default port is 8080. To change it, set `server.port` in `backend/src/main/resources/application.properties`.

---

## Frontend setup

### Prerequisites
- Node.js 18+ and npm

### Run (dev)
```bash
cd frontend
npm install
npm start
```
Open `http://localhost:3000`.

### API base URL
The API URL is currently hardcoded in `frontend/src/App.js` as `http://localhost:8080/tasks`. If you change the backend port or deploy, update this constant (or refactor to use an env var like `REACT_APP_API_URL`).

### Production build
```bash
cd frontend
npm run build
```
This produces a static build in `frontend/build/`. (Not currently wired to be served by the backend.)

---

## Project structure
```
backend/   # Spring Boot app
frontend/  # React app (CRA)
```

## Troubleshooting
- If the frontend can’t reach the backend, ensure the backend is running on port 8080 and that the API URL in `App.js` matches.
- For CORS errors when using a different frontend origin, update `@CrossOrigin` in `TaskController`.


