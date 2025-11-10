# HR Connect

A full-stack, Apple-style HR management portal with HR and Candidate roles.

## Tech Stack
- Server: Node.js, Express, PostgreSQL (Neon), Drizzle ORM, JWT, bcrypt
- Client: React (Vite), Tailwind CSS, React Router, Axios

## Quick Start

1. Database setup (Neon)
- Sign up at [neon.tech](https://neon.tech)
- Create a new project
- Copy your connection string
- Run the SQL in `server/src/db/init.sql` in Neon SQL Editor

2. Server setup
```
cd server
cp .env.example .env
# Edit .env:
# - Set DATABASE_URL to your Neon connection string
# - Set JWT_SECRET to a random secure string
npm install
npm run dev
```

3. Client setup
```
cd client
cp .env.example .env
# set VITE_API_URL (e.g., http://localhost:5000)
npm install
npm run dev
```

3. Default ports
- Server: 5000
- Client: 5173

## Features
- Role-based auth (HR/Candidate)
- Candidate profile CRUD (self)
- HR dashboard to view candidates
- Apple-inspired minimal UI
