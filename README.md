# Université API — Student-Course Management

REST API built with **NestJS + TypeORM + PostgreSQL**, documented with **Swagger**, and runnable with **Docker**.

Three tables only:

| Table | Columns |
|---|---|
| `etudiant` | `id` (PK), `nom`, `email` (unique) |
| `cours` | `id` (PK), `titre`, `duree` |
| `cours_etudiant` | `id` (PK), `etudiantId` (FK), `coursId` (FK), `dateInscription` |

`cours_etudiant` is an **explicit junction entity** (two `@ManyToOne`) rather than a direct `@ManyToMany`, because the relationship itself carries data (`dateInscription`).

```
Etudiant 1 ──< CoursEtudiant >── 1 Cours
```

Rules implemented:
- A student cannot be enrolled twice in the same course (unique constraint + `409 Conflict`).
- Deleting a student or a course also deletes its enrollments (`ON DELETE CASCADE`).
- Student emails are unique (`409 Conflict`).
- Input is validated (`class-validator`); unknown fields are rejected.

---

## Project structure

```
.
├── Dockerfile
├── docker-compose.yml        # PostgreSQL + API
├── .env.example
├── package.json
└── src/
    ├── main.ts               # bootstrap, ValidationPipe, Swagger
    ├── app.module.ts         # TypeORM config (reads .env)
    ├── etudiants/            # entity, dto, controller, service, module
    ├── cours/                # entity, dto, controller, service, module
    └── cours-etudiant/       # entity, dto, controller, service, module
```

---

## Run with Docker (recommended)

**Requirements:** Docker and Docker Compose.

```bash
# 1. (optional) customise settings
cp .env.example .env

# 2. build and start PostgreSQL + the API
docker compose up -d --build

# 3. follow the logs (wait for "Swagger UI on ...")
docker compose logs -f api
```

Then open:

- **Swagger UI:** http://localhost:3000/api/docs
- **OpenAPI JSON:** http://localhost:3000/api/docs-json
- **API base URL:** http://localhost:3000

The API waits for PostgreSQL to be healthy before starting, and tables are created automatically (`synchronize: true`).

Useful commands:

```bash
docker compose ps                 # status
docker compose down               # stop (data is kept in the pgdata volume)
docker compose down -v            # stop AND delete the database data
docker compose up -d --build      # rebuild after code changes
docker compose exec db psql -U postgres -d universite   # open a SQL shell
```

> If port 3000 or 5432 is already used on your machine, change `APP_PORT` / `DB_PORT` in `.env`.

---

## Run locally (without Docker for the API)

**Requirements:** Node.js 22+, and a PostgreSQL instance.

```bash
cp .env.example .env              # DB_HOST=localhost by default
docker compose up -d db           # easiest way to get a PostgreSQL (or use your own)
npm install
npm run start:dev                 # watch mode
```

Production build: `npm run build && npm run start:prod`.

---

## Endpoints

| Method | Route | Description |
|---|---|---|
| POST | `/etudiants` | Create a student |
| GET | `/etudiants` | List students |
| GET | `/etudiants/:id` | Get a student |
| PATCH | `/etudiants/:id` | Update a student |
| DELETE | `/etudiants/:id` | Delete a student (and enrollments) |
| **GET** | **`/etudiants/:id/cours`** | **All courses of a student** |
| POST | `/cours` | Create a course |
| GET | `/cours` | List courses |
| GET | `/cours/:id` | Get a course |
| PATCH | `/cours/:id` | Update a course |
| DELETE | `/cours/:id` | Delete a course (and enrollments) |
| GET | `/cours/:id/etudiants` | All students of a course |
| **POST** | **`/inscriptions`** | **Enroll a student in a course** |
| GET | `/inscriptions` | List enrollments (with student + course) |
| GET | `/inscriptions/:id` | Get an enrollment |
| PATCH | `/inscriptions/:id` | Change the enrollment date |
| DELETE | `/inscriptions/:id` | Cancel an enrollment |

---

## Quick demo (reproduces the example data)

You can do all of this from Swagger UI ("Try it out"), or with curl:

```bash
B=http://localhost:3000
H='Content-Type: application/json'

# Students
curl -X POST $B/etudiants -H "$H" -d '{"nom":"Ahmed","email":"ahmed@gmail.com"}'
curl -X POST $B/etudiants -H "$H" -d '{"nom":"Mohamed","email":"mohamed@gmail.com"}'

# Courses
curl -X POST $B/cours -H "$H" -d '{"titre":"NestJS","duree":30}'
curl -X POST $B/cours -H "$H" -d '{"titre":"PostgreSQL","duree":20}'

# Enrollments (dateInscription is optional, defaults to today)
curl -X POST $B/inscriptions -H "$H" -d '{"etudiantId":1,"coursId":1,"dateInscription":"2026-11-30"}'
curl -X POST $B/inscriptions -H "$H" -d '{"etudiantId":1,"coursId":2,"dateInscription":"2026-11-30"}'
curl -X POST $B/inscriptions -H "$H" -d '{"etudiantId":2,"coursId":1,"dateInscription":"2026-11-30"}'

# Courses of Ahmed (NestJS + PostgreSQL)
curl $B/etudiants/1/cours

# Students of NestJS (Ahmed + Mohamed)
curl $B/cours/1/etudiants
```

Example response of `GET /etudiants/1/cours`:

```json
{
  "etudiant": { "id": 1, "nom": "Ahmed", "email": "ahmed@gmail.com" },
  "cours": [
    { "id": 1, "titre": "NestJS", "duree": 30, "inscriptionId": 1, "dateInscription": "2026-11-30" },
    { "id": 2, "titre": "PostgreSQL", "duree": 20, "inscriptionId": 2, "dateInscription": "2026-11-30" }
  ]
}
```

Error examples: `409` duplicate email or duplicate enrollment, `404` unknown student/course/enrollment, `400` invalid body or id.

---

## Configuration (`.env`)

| Variable | Default | Description |
|---|---|---|
| `APP_PORT` | `3000` | Host port exposed by Docker |
| `PORT` | `3000` | Port the app listens on (local run) |
| `DB_HOST` | `localhost` | Overridden to `db` by docker compose |
| `DB_PORT` | `5432` | PostgreSQL port |
| `DB_USERNAME` | `postgres` | |
| `DB_PASSWORD` | `postgres` | **Change it** outside of local development |
| `DB_NAME` | `universite` | |
| `DB_SYNCHRONIZE` | `true` | Dev only. Use migrations and `false` in production |

---

## Troubleshooting

- **`port is already allocated`** → change `APP_PORT` or `DB_PORT` in `.env`.
- **API cannot reach the database (local run)** → check `DB_HOST=localhost` and that PostgreSQL is running (`docker compose up -d db`).
- **Reset all data** → `docker compose down -v`.
- **Password change has no effect** → the database volume keeps the old password; run `docker compose down -v` first.
