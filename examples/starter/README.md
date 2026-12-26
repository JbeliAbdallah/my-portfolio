# Portfolio starter

The small portfolio built in the video "Build a portfolio from zero": a home page, projects from a database, an admin with a login, and a contact form.

## Start it

```bash
npm install
npx prisma dev --detach
```

Copy `.env.example` to `.env`. Put the address that starts with `postgres://` in `DATABASE_URL`, and fill in the other lines. Then:

```bash
npx prisma migrate deploy
npx prisma generate
npx tsx prisma/seed.ts
npm run dev
```

Open [localhost:3000](http://localhost:3000) and [localhost:3000/admin](http://localhost:3000/admin).

## Where to look

| File | What it does |
| --- | --- |
| `src/app/page.tsx` | The home page |
| `src/components` | The parts of the home page |
| `prisma/schema.prisma` | The tables |
| `src/lib/prisma.ts` | The connection to the database |
| `src/app/admin` | The page and the action that add a project |
| `src/app/login`, `src/lib/auth.ts` | The login |
| `src/app/contact-actions.ts` | Saves and emails a message |
| `prisma/seed.ts` | Creates your account |

It is kept small on purpose. For error messages, editing, uploads and more, read the [full project](../../README.md).
