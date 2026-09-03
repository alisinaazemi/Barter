# Hesabfa

Hesabfa is a finance and inventory management application for a business workflow with customer, product, purchase, sale, payment, debt, reporting, and user management modules.

## Project structure

- `backend/` — Express + Prisma API and business logic
- `frontend/` — Vite React dashboard UI
- `docs/` — project documents and supporting notes
- `prisma/` — Prisma schema and database configuration (in the backend project)

## Tech stack

- Frontend: React, Vite, React Router, Tailwind CSS, lucide-react
- Backend: Node.js, Express, TypeScript, Prisma, PostgreSQL
- Auth: JWT + bcrypt
- Validation: Zod

## Prerequisites

- Node.js 20+
- PostgreSQL 15+
- npm

## Setup

1. Install dependencies:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. Create environment files:
   ```bash
   cp backend/.env.example backend/.env
   ```

3. Update the environment values in `backend/.env`:
   ```env
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/hesabfa_dev?schema=public"
   JWT_SECRET="change-this-to-a-long-random-secret"
   JWT_EXPIRES_IN="7d"
   PORT=4000
   BASE_CURRENCY="AFN"
   NODE_ENV="development"
   ```

## Database

Generate and apply the Prisma schema:

```bash
cd backend
npx prisma generate
npx prisma migrate dev --name init
```

If you need to reset the database locally:

```bash
npx prisma migrate reset
```

## Seed data

```bash
cd backend
npm run seed
```

This creates the default roles, permissions, owner user, currencies, and base inventory data.

## Development

```bash
cd backend && npm run dev
cd frontend && npm run dev
```

The frontend expects the backend API to be running on the configured port, typically `http://localhost:4000`.

## Production build

```bash
cd backend && npm run build
cd frontend && npm run build
```

Run the backend in production mode:

```bash
cd backend
npm run start
```

Serve the frontend production bundle through the Vite preview or a static web host.

## Important configuration notes

- JWT secret must be set in environment variables and never committed to source control.
- Database credentials should be stored in `.env` and not hardcoded in application code.
- Role-based permissions are seeded automatically and enforced in the backend middleware.
- The business rules for invoice, inventory, and customer debt logic live in `backend/src/lib/business.ts`.

## Default admin account

After seeding, the default owner account is:

- Email: `owner@hesabfa.local`
- Password: `Password123!`

Use this only for local development.

## Deployment

For production deployment:

1. Build both the backend and frontend.
2. Configure a managed PostgreSQL instance and set `DATABASE_URL`.
3. Apply checked-in Prisma migrations with `cd backend && npm run migrate:deploy`.
4. Set a strong `JWT_SECRET` and `FRONTEND_ORIGINS`.
5. Run the backend behind a process manager or container runtime.
6. Serve the frontend through a static host or CDN, with API requests routed to the backend.
