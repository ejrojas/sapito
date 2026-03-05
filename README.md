# SAPITO (Simple API Toolkit Orchestrator)

SAPITO is a reusable REST API starter built with Node.js, TypeScript, Fastify, Prisma, and selectable SQL connectors (PostgreSQL or MySQL).

## Included Features

- Modular resource structure (`controllers`, `services`, `routes`, `schemas`)
- Versioned API routes under `/api/v1`
- Prisma ORM + migration scripts
- Zod request validation
- Global error handling
- Pagination helper
- JWT authentication middleware
- Standardized JSON response shape
- OpenAPI/Swagger docs at `/docs`
- Environment-based configuration via `.env`
- Pino logging (pretty logs in development)
- Global rate limiting
- Sample `users` resource with full CRUD

## Quick Start

1. Install dependencies

```bash
npm install
```

2. Copy environment variables

```bash
copy .env.example .env
```

3. Update `DATABASE_PROVIDER`, `DATABASE_URL`, and `JWT_SECRET` in `.env`

4. Generate Prisma client

```bash
npm run prisma:generate
```

5. Run migrations

```bash
npm run prisma:migrate -- --name init
```

6. Start development server

```bash
npm run dev
```

## Scripts

- `npm run dev` - start development server with watch mode
- `npm run env:prepare` - auto-generate `JWT_SECRET` in `.env` when missing/invalid
- `npm run build` - prepare env and compile TypeScript to `dist`
- `npm run start` - run compiled app
- `npm run lint` - lint TypeScript files
- `npm run prisma:prepare` - select Prisma schema from `DATABASE_PROVIDER`
- `npm run prisma:generate` - generate Prisma client
- `npm run prisma:migrate` - run Prisma migrations in development
- `npm run prisma:migrate:deploy` - run migrations in deployment
- `npm run prisma:studio` - open Prisma Studio

## Database Connector Selection

Set connector in `.env`:

- PostgreSQL:
  - `DATABASE_PROVIDER=postgresql`
  - `DATABASE_URL=postgresql://postgres:postgres@localhost:5432/sapito?schema=public`
- MySQL:
  - `DATABASE_PROVIDER=mysql`
  - `DATABASE_URL=mysql://root:password@localhost:3306/sapito`

How it works:
- `npm run prisma:prepare` copies either `prisma/schema.postgresql.prisma` or `prisma/schema.mysql.prisma` into `prisma/schema.prisma`.
- All Prisma scripts call `prisma:prepare` first.
- Migrations are separated by provider in:
  - `prisma/migrations/postgresql`
  - `prisma/migrations/mysql`

## JWT Secret Generation

- Running `npm run build` executes `npm run env:prepare` first.
- `env:prepare` checks `.env` and generates a secure `JWT_SECRET` if it is:
  - missing,
  - empty,
  - still the placeholder value,
  - or shorter than 16 characters.

## API Response Format

All endpoints follow the same response envelope:

```json
{
  "success": true,
  "message": "Users fetched successfully",
  "data": [],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 0,
    "totalPages": 0
  }
}
```

## Auth Flow

1. Register user: `POST /api/v1/auth/register`
2. Login user: `POST /api/v1/auth/login`
3. Use returned JWT in `Authorization: Bearer <token>` for protected routes

## Users CRUD Endpoints

- `POST /api/v1/users`
- `GET /api/v1/users?page=1&limit=10`
- `GET /api/v1/users/:id`
- `PATCH /api/v1/users/:id`
- `DELETE /api/v1/users/:id`
