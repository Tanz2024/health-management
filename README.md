# MyHealth

MyHealth is a full-stack healthcare platform for managing doctors, clinics, appointments, reviews, and patient reports. The backend is a NestJS API with Prisma and PostgreSQL, and the frontend is a Next.js application.

## Architecture

- `backend/`: NestJS API, Prisma schema, and database migrations
- `frontend/`: Next.js app with Tailwind CSS

## Tech Stack

- Backend: NestJS, Prisma, PostgreSQL, JWT/Passport
- Frontend: Next.js 15, React 18, Tailwind CSS
- Tooling: TypeScript, ESLint, Prettier

## Requirements

- Node.js 20+
- npm 10+
- PostgreSQL 14+

## Environment Variables

Create environment files for each app.

`backend/.env`
```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DB_NAME
JWT_SECRET=replace_me
```

`frontend/.env.local`
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001
```

## Local Development

Install dependencies for both apps:

```powershell
cd backend
npm install

cd ..\frontend
npm install
```

Run database migrations and generate Prisma client:

```powershell
cd backend
npm run prisma:generate
npm run prisma:migrate
```

Start the backend (default `http://localhost:3001`):

```powershell
cd backend
npm run start:dev
```

Start the frontend (default `http://localhost:3000`):

```powershell
cd frontend
npm run dev
```

## Prisma and Seeding

If you want to seed the database:

```powershell
cd backend
npm run prisma:seed
```

Open Prisma Studio:

```powershell
cd backend
npm run prisma:studio
```

## Production Build

Backend build:

```powershell
cd backend
npm run build
npm run start
```

Frontend build:

```powershell
cd frontend
npm run build
npm run start
```

## Deployment Notes

- Ensure `DATABASE_URL` and `JWT_SECRET` are set in production.
- Run `npm run prisma:migrate` during release to apply migrations.
- Serve the frontend and backend behind a reverse proxy with HTTPS.
- Configure CORS and trusted origins in the backend for production domains.

## Project Scripts

Backend scripts (`backend/package.json`):

- `start`: Start the NestJS server
- `start:dev`: Start with hot reload
- `build`: Compile TypeScript
- `lint`: Lint backend sources
- `format`: Prettier formatting
- `prisma:generate`: Generate Prisma client
- `prisma:migrate`: Apply migrations in development
- `prisma:studio`: Prisma GUI
- `prisma:seed`: Seed database

Frontend scripts (`frontend/package.json`):

- `dev`: Start Next.js dev server
- `build`: Create production build
- `start`: Run the production server
- `lint`: Lint frontend sources

## License

Proprietary. All rights reserved.
