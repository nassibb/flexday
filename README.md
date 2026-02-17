# Flexday Dashboard

This was scaffolded using [Create T3 App](https://create.t3.gg/). Key pieces include:
- NextJS
- TailwindCSS
- Typescript
- tRPC
- Drizzle ORM

## Setup

Use [bun](https://bun.sh/) as an alternative to npm, because it installs dependencies much faster.

Create a `.env` file from the `.env.template`

```bash
cp .env.template .env
```

Get the google client id and secret from Discord and add them to the `.env` file. You should be able to sign in with your berkeley gmail.

[Install docker](https://docs.docker.com/engine/install/) and make sure you can run docker commands in your terminal.

```bash
docker -v
```

Install the dependencies
```bash
bun install
```

Run the database setup script
```
./start-database.sh
```

Let me know if you have issues on windows, but is should for sure work on mac. I also give more info about what this script is doing [here](https://education.codifyberkeley.org/docs/Bonus/running-postgres-with-docker).

Push the database schema to the database
```
bun db:push
```

Run the development server
```bash
bun dev
```

Try signing in with your berkeley gmail. Then inspect the contents of the database
```bash
bun db:studio
```

and make sure a user was created.
