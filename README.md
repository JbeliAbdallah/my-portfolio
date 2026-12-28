# Abdallah Jebali, portfolio

The portfolio of Abdallah Jebali, a full-stack web developer from Tunisia, with a private admin to manage its content.

**Live site:** [abdallah-jbeli.vercel.app](https://abdallah-jbeli.vercel.app)

![The home page in the light theme](docs/images/home.webp)

## What it does

**For visitors**

- Projects, experience, skills, teaching, education and a CV to download
- An interactive map that finds the shortest route with Dijkstra's algorithm
- Competition robots in 3D: turn them around, watch them being built or play a match
- A contact form that saves each message and sends it by email
- Light and dark themes, on phones and computers

**For the owner, at `/admin`**

- Add, edit, hide and delete all the content without touching the code
- Upload pictures and the CV
- Read and answer messages

![The admin dashboard](docs/images/admin.webp)

## Built with

| Part | Tools |
| --- | --- |
| Website and server | [Next.js](https://nextjs.org) 16, [React](https://react.dev) 19, [TypeScript](https://www.typescriptlang.org) |
| Design | [Tailwind CSS](https://tailwindcss.com) 4 |
| Database | [PostgreSQL](https://www.postgresql.org) with [Prisma](https://www.prisma.io) 7 |
| Checking forms | [Zod](https://zod.dev) |
| Admin login | [jose](https://github.com/panva/jose) (signed cookie), [bcryptjs](https://github.com/dcodeIO/bcrypt.js) (password hash) |
| 3D robots | [three.js](https://threejs.org), models made in Blender |
| Files and email | [Cloudinary](https://cloudinary.com), [Resend](https://resend.com) |
| Hosting | [Vercel](https://vercel.com) |

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

**1. Get the code**

```bash
git clone https://github.com/JbeliAbdallah/my-portfolio.git
cd my-portfolio
npm install
```

**2. Create your settings file**

Copy `.env.example` to `.env`. Fill in `DATABASE_URL`, `SESSION_SECRET`, `ADMIN_EMAIL` and `ADMIN_PASSWORD`. The Cloudinary and Resend settings are only needed for uploads and emails.

No PostgreSQL yet? Prisma can run one for you. Start it, then copy the address it prints into `DATABASE_URL`:

```bash
npx prisma dev --detach --name portfolio
```

**3. Create the tables and the admin account**

```bash
npm run setup
npm run admin
```

**4. Start the site**

```bash
npm run dev
```

Open [localhost:3000](http://localhost:3000), and [localhost:3000/admin](http://localhost:3000/admin) to add your content.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site for development |
| `npm run build` | Builds the site for production |
| `npm start` | Runs the built site |
| `npm run lint` | Looks for mistakes in the code |
| `npm run typecheck` | Checks the TypeScript types |
| `npm run setup` | Prepares Prisma and creates the database tables |
| `npm run admin` | Creates the admin account, or resets its password |
| `npm run content` | Adds Abdallah's own content. It never changes existing entries |

## Project structure

```text
prisma/            Database tables, their history, and setup scripts
public/            Pictures, 3D models, the film and the CV
src/
  app/             Pages: the home page, /admin and /api/health
  components/
    portfolio/     Sections of the public page
    admin/         Building blocks of the admin
    robots/        The 3D robot viewer
    ui/            Shared by both, such as the theme switch
  content/         Texts that are not in the database
  lib/             Login, database, uploads, email and form checks
docs/              Guides
```

## Learn more

- [Project guide](docs/PROJECT-GUIDE.md): how everything works, explained step by step
- [Test scenarios](docs/TEST-SCENARIOS.md): how to check every feature by hand

- [Starter project](examples/starter): a small version, to build your own portfolio from

## Put it online

1. Push the project to GitHub and import it in [Vercel](https://vercel.com/new).
2. Add the settings from `.env.example` under **Settings, Environment Variables**.
3. Run `npm run setup` and `npm run admin` once with the address of your online database.

After that, every push to `main` updates the live site.

## Contact

[Portfolio](https://abdallah-jbeli.vercel.app) · [LinkedIn](https://www.linkedin.com/in/abdallah-jbeli) · [YouTube](https://www.youtube.com/@AbdallahJbeliCode)

The code is here to learn from. The texts, photos, CV, company logos and robot models are not for reuse.
