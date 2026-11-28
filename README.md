# Notes App

A full-stack practice notes application built with **Next.js (App Router)**, **Node.js (
ode:http)**, and **PostgreSQL**.

## Tech Stack & Architecture Choices
- **Frontend (web/):** Next.js (TypeScript, App Router, Server Components & Server Actions) styled with Tailwind CSS.
- **Backend (pi/):** Plain Node.js (
ode:http) with pg (node-postgres). I chose 
ode:http instead of a framework like Express to keep the backend lightweight with zero external routing overhead for a small set of REST endpoints.
- **Database:** PostgreSQL 16 running in Docker.

## Custom Feature Added: Pin Important Notes
- **Problem:** As the list of notes grows, important or urgent notes get pushed down the page and become hard to find quickly.
- **Solution:** Added an is_pinned boolean column to PostgreSQL, a PATCH /notes/:id/pin endpoint in the API, and a Pin/Unpin toggle in the UI so pinned notes always stay highlighted at the top.
- **Verification:** Clicking **Pin** moves the note to the top with a visual highlight (📌 Pinned), and refreshing the page keeps it pinned because the state is persisted in PostgreSQL.

---

## How to Run Locally

### 1. Start PostgreSQL (Docker)
`ash
docker run --name notes-db -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres:16
`

Create the 
otes table using pi/schema.sql:
`ash
docker exec -i notes-db psql -U postgres < api/schema.sql
`

### 2. Start the Node.js API (Port 4000)
`ash
cd api
cp .env.example .env
npm install
node --env-file=.env server.js
`

### 3. Start the Next.js Frontend (Port 3000)
Open a new terminal:
`ash
cd web
npm install
npm run dev
`

Open [http://localhost:3000](http://localhost:3000) in your browser.
