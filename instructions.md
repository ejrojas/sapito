# SAPITO Agent Instructions

This file is the operational guide for any AI agent working in this repository.

## 1) Project Overview

- Project name: SAPITO (Simple API Toolkit Orchestrator)
- Project type: reusable REST API starter template
- Runtime: Node.js + TypeScript
- Framework: Fastify
- Database: selectable connector (`postgresql` or `mysql`)
- ORM: Prisma
- Validation: Zod
- Auth: JWT (`@fastify/jwt`)
- Docs: OpenAPI/Swagger (`/docs`)
- Logging: Fastify logger with `pino-pretty` in development
- Security/perf: global rate limiting

Main goal of this boilerplate:
- Provide a clean, modular API foundation ready for new resources/modules.

## 2) Current Architecture

Top-level structure:
- `prisma/` -> Prisma schema + migrations
- `src/` -> application source code
- `src/app/` -> app builder + route mounting
- `src/config/` -> validated environment configuration
- `src/plugins/` -> Fastify plugin registration
- `src/middleware/` -> auth + global error handling
- `src/common/` -> shared helpers, types, Prisma client
- `src/resources/` -> domain modules (currently `auth`, `users`)

Resource pattern (modular):
- `<resource>.schema.ts` -> Zod schemas and input types
- `<resource>.service.ts` -> business/data access logic
- `<resource>.controller.ts` -> request/response orchestration
- `<resource>.routes.ts` -> Fastify route definitions

API versioning:
- All application endpoints are under `/api/v1` (except `/health` and `/docs`).

## 3) What Is Already Implemented

Implemented features:
- Versioned routes with `/api/v1`
- Standard JSON response envelope (`success`, `message`, `data`, optional `meta`)
- Global error handler:
  - Zod validation errors -> 400
  - Prisma unique constraint (`P2002`) -> 409
  - fallback internal errors -> 500
- Pagination helper with `page`, `limit`, `skip`, `meta`
- JWT authentication middleware for protected routes
- Swagger UI docs at `/docs`
- Rate limiting via `@fastify/rate-limit`
- Environment parsing/validation via Zod
- Prisma setup with `User` model and generate/migration scripts
- Connector switch system using `DATABASE_PROVIDER` + schema templates

Sample resources:
- `auth` resource:
  - `POST /api/v1/auth/register`
  - `POST /api/v1/auth/login`
- `users` resource (full CRUD, protected):
  - `POST /api/v1/users`
  - `GET /api/v1/users?page=1&limit=10`
  - `GET /api/v1/users/:id`
  - `PATCH /api/v1/users/:id`
  - `DELETE /api/v1/users/:id`

## 4) What Was Done So Far

Project creation summary:
1. Initialized npm project.
2. Installed runtime dependencies:
   - `fastify`, Fastify plugins, `zod`, `prisma`, `@prisma/client`, `bcrypt`, `dotenv`, `pino-pretty`.
3. Installed dev dependencies:
   - `typescript`, `tsx`, `eslint`, TypeScript ESLint packages, typings.
4. Initialized Prisma and added connector templates for PostgreSQL and MySQL.
5. Created app/module directory structure.
6. Added TypeScript and ESLint configs.
7. Implemented core app bootstrap, plugins, middleware, shared helpers.
8. Implemented `auth` + `users` modules with routes/services/controllers/schemas.
9. Added README and `.env.example`.
10. Verified generation/build/lint successfully.

Important environment note:
- Prisma v7 was not compatible with current local Node version (`22.1.0`), so Prisma was pinned to v6, which works in this environment.

## 5) How the App Works

Request flow:
1. Fastify app is built in `src/app/build-app.ts`.
2. Plugins are registered in `src/plugins/index.ts`:
   - validator/serializer compilers
   - JWT
   - rate limit
   - Swagger + Swagger UI
3. Routes are mounted in `src/app/routes.ts`.
4. Controllers validate/parse input and call services.
5. Services perform DB operations through Prisma.
6. Responses are returned through shared `sendResponse()`.
7. Errors are normalized by global error handler.

Auth behavior:
- Login returns JWT token.
- Protected routes use `authenticate` middleware and require `Authorization: Bearer <token>`.

## 6) Environment Configuration

Expected env vars (see `.env.example`):
- `NODE_ENV`
- `PORT`
- `HOST`
- `DATABASE_PROVIDER` (`postgresql` or `mysql`)
- `DATABASE_URL`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `RATE_LIMIT_MAX`
- `RATE_LIMIT_TIME_WINDOW`
- `LOG_LEVEL`

Minimum required for running:
- valid `DATABASE_PROVIDER`
- valid connector-specific `DATABASE_URL`
- secure `JWT_SECRET` (>= 16 chars)

Connector examples:
- PostgreSQL:
  - `DATABASE_PROVIDER=postgresql`
  - `DATABASE_URL=postgresql://postgres:postgres@localhost:5432/sapito?schema=public`
- MySQL:
  - `DATABASE_PROVIDER=mysql`
  - `DATABASE_URL=mysql://root:password@localhost:3306/sapito`

## 7) Setup and Usage

First-time setup:
1. Install dependencies:
   - `npm install`
2. Configure env:
   - copy `.env.example` -> `.env`
   - update `DATABASE_PROVIDER`, `DATABASE_URL`, `JWT_SECRET`
3. Generate Prisma client:
   - `npm run prisma:generate`
4. Create/apply migration:
   - `npm run prisma:migrate -- --name init`
5. Run development server:
   - `npm run dev`

Useful scripts:
- `npm run dev`
- `npm run env:prepare`
- `npm run build`
- `npm run start`
- `npm run lint`
- `npm run prisma:prepare`
- `npm run prisma:generate`
- `npm run prisma:migrate`
- `npm run prisma:migrate:deploy`
- `npm run prisma:studio`

Docs and health:
- Swagger UI: `http://localhost:3000/docs`
- Health endpoint: `GET /health`

## 8) Conventions for Future Agents

When adding a new resource:
1. Create folder in `src/resources/<resource>/`.
2. Add these files:
   - `<resource>.schema.ts`
   - `<resource>.service.ts`
   - `<resource>.controller.ts`
   - `<resource>.routes.ts`
3. Mount routes under `/api/v1` in `src/app/routes.ts`.
4. Use `sendResponse()` for output consistency.
5. Use Zod schemas for all body/params/query validation.
6. Protect routes using `authenticate` when needed.
7. Update Swagger tags/schemas as needed.

General rules:
- Keep business logic in services, not routes.
- Keep controllers thin.
- Reuse helpers from `src/common/helpers`.
- Maintain consistent error mapping.
- Prefer paginated list endpoints.

Prisma connector rules:
- Do not manually edit `prisma/schema.prisma` (generated file).
- Edit templates instead:
  - `prisma/schema.postgresql.prisma`
  - `prisma/schema.mysql.prisma`
- Run `npm run prisma:prepare` after changing `DATABASE_PROVIDER`.
- Keep provider-specific migrations isolated:
  - `prisma/migrations/postgresql`
  - `prisma/migrations/mysql`

JWT secret automation:
- `npm run build` runs `npm run env:prepare` before compilation.
- `env:prepare` auto-generates `JWT_SECRET` in `.env` when missing, empty, placeholder, or too short.

## 9) Current Gaps / TODO (for agents)

- Add automated tests (unit/integration/e2e).
- Add refresh token or token revocation strategy if needed.
- Add request/response schema examples for richer Swagger docs.
- Add role/permission authorization layer if project requires RBAC.
- Add Docker compose variants for API + PostgreSQL/MySQL if desired.

## 10) Quick API Smoke Test

1. Register:
   - `POST /api/v1/auth/register`
2. Login:
   - `POST /api/v1/auth/login` -> copy token
3. Call protected users endpoints with:
   - `Authorization: Bearer <token>`

If something fails:
- Check env values.
- Check DB connection.
- Ensure migrations were run.
- Rebuild with `npm run build`.

