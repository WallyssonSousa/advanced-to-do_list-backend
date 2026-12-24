# Task Manager: API

API for managing tasks in teams, built with hexagonal architecture.

Front end: [advanced_to-do_list-frontend](https://github.com/WallyssonSousa/advanced_to-do_list-frontend)

## Features

- Sign-up with a temporary password sent by email
- JWT login and password change on first access
- Teams: create, edit, list members and leave
- Tasks with status, priority, tag, assignee and manual ordering

## Tech stack

Node.js · TypeScript · Express · PostgreSQL · TypeORM · Pino

## Getting started

Requires Node.js and PostgreSQL. Create a `.env` file:

```bash
PORT=3090
JWT_SECRET=
DB_HOST=localhost
DB_PORT=5432
DB_USER=
DB_PASSWORD=
DB_NAME=
CREDENTIALS_API_URL=   # send-credentials endpoint of the mailer service
CREDENTIALS_API_KEY=   # API_KEY of the mailer service
PROJECT_ID=            # project registered in the mailer service
```

```bash
npm install
npm run migration:run
npm run dev
```

Request examples are in [docs](docs/tasks_api_examples.md).

## Technical decisions

- **Hexagonal architecture.** Use cases depend on ports, so Express and TypeORM stay at the edges.
- **One class per use case.** Each action is easy to find and change on its own.
- **Email as a separate service.** Credentials are sent by [credential_mailer_microservice](https://github.com/WallyssonSousa/credential_mailer_microservice), which other systems can reuse.
- **Team membership checked in the use case.** Only members can read or change a team's tasks, whatever the entry point.

## Status

In progress. Next: automated tests.
