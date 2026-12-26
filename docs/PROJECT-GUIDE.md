# Project guide

This guide explains how the portfolio is built, so you can understand it, change it, and explain it in an interview. Read it with the project open next to you.

1. [The big picture](#1-the-big-picture)
2. [The tools and why they are used](#2-the-tools-and-why-they-are-used)
3. [The database](#3-the-database)
4. [What happens when someone opens the site](#4-what-happens-when-someone-opens-the-site)
5. [What happens when you save in the admin](#5-what-happens-when-you-save-in-the-admin)
6. [The login](#6-the-login)
7. [The contact form](#7-the-contact-form)
8. [Every folder and file](#8-every-folder-and-file)
9. [The interactive parts](#9-the-interactive-parts)
10. [The settings](#10-the-settings)
11. [How it goes online](#11-how-it-goes-online)
12. [How to change things](#12-how-to-change-things)
13. [Interview questions](#13-interview-questions)
14. [Small dictionary](#14-small-dictionary)

## 1. The big picture

The project is one Next.js application. It contains the public page, the private admin and the server code. This is called a **full-stack** application.

```mermaid
flowchart LR
  V[Visitor] --> N[Next.js on Vercel]
  A[You, in the admin] --> N
  N <--> D[(PostgreSQL database)]
  N --> C[Cloudinary: pictures and PDF]
  N --> R[Resend: email]
  R --> I[Your inbox]
```

- **Vercel** runs the code.
- **PostgreSQL** keeps the content: projects, jobs, skills, messages.
- **Cloudinary** keeps the files you upload in the admin.
- **Resend** sends you an email when someone uses the contact form.

## 2. The tools and why they are used

| Tool | What it is | Why it is here |
| --- | --- | --- |
| **React** | Builds pages from small pieces called components | Each section is one component, such as `Hero` or `Projects` |
| **Next.js** | A framework around React | Gives pages, server code and fast loading in one project |
| **TypeScript** | JavaScript with types | Finds many mistakes before the site runs |
| **Tailwind CSS** | Styles written as short class names | The design stays next to the HTML, for example `text-3xl font-bold` |
| **PostgreSQL** | A database with tables | Safe, free and used by many companies |
| **Prisma** | Lets TypeScript talk to the database | You write `prisma.project.findMany()` instead of SQL |
| **Zod** | Checks data | Refuses a wrong email, an empty title or a bad link |
| **bcryptjs** | Turns a password into a hash | The real password is never stored |
| **jose** | Signs the login cookie | Nobody can make a fake one |
| **three.js** | 3D in the browser | Shows the robots |
| **react-icons** | A set of icons | Menu, social and skill icons |

## 3. The database

### Where is it?

There are two separate databases. A change in one never appears in the other.

| | Local | Live |
| --- | --- | --- |
| Used by | `npm run dev` on your PC | [abdallah-jbeli.vercel.app](https://abdallah-jbeli.vercel.app) |
| Where | On your PC, started by Prisma | Online. The project says it is on [Neon](https://console.neon.tech); sign in there to see it |
| Address | `DATABASE_URL` in the `.env` file | `DATABASE_URL` in Vercel, under Settings, Environment Variables |

To look at the local data like a spreadsheet, run `npx prisma studio`.

### How it was made

1. The tables are described in `prisma/schema.prisma`.
2. The command `npx prisma migrate dev` compared that file with the database and wrote the SQL in `prisma/migrations`.
3. `npx prisma migrate deploy` runs that SQL on any other database, so all of them have the same tables.
4. `npx prisma generate` creates the TypeScript code in `src/generated/prisma`. That folder is not on GitHub, because the command makes it again.

### The tables

| Table | What it keeps | Main columns |
| --- | --- | --- |
| `Admin` | The admin account | `email`, `passwordHash` |
| `Profile` | You. It has one row | `fullName`, `headline`, `bio`, `avatarUrl`, `cvUrl` |
| `SiteSettings` | The site. It has one row | `siteName`, `siteDescription`, `logoUrl`, `faviconUrl` |
| `Project` | Projects | `title`, `slug`, `description`, `technologies`, `featured` |
| `Experience` | Jobs | `company`, `position`, `startDate`, `endDate`, `isCurrent` |
| `Education` | Degrees | `institution`, `degree`, `startDate`, `endDate` |
| `Skill` | Skills | `name`, `category`, `icon`, `order` |
| `Service` | Services | `title`, `description`, `order` |
| `Course`, `Video` | Courses and videos | `title`, links, picture |
| `SocialLink` | Links to your profiles | `platform`, `url`, `order` |
| `ContactMessage` | Messages from visitors | `name`, `email`, `message`, `isRead` |

Good to know:

- Every row has an `id`, a unique text made automatically.
- `isVisible` hides a row from visitors without deleting it.
- `slug` is a short unique name. The project with the slug `bio-waste-collection` shows the route map.
- The tables are not connected to each other, because a skill does not belong to a project here. A blog would need a relation, for example one post with many comments.
- Pictures are not in the database. It only keeps their address.
- `Skill.level`, `Service.icon` and `SocialLink.icon` are from the first version. The site no longer uses them.

## 4. What happens when someone opens the site

1. The browser asks for `/`. Next.js runs `src/app/page.tsx` on the server.
2. The page asks the database for everything at the same time, with `Promise.all`. This is faster than asking one table after another.
3. It gives the data to the sections: `<Projects projects={projects} />`.
4. The server sends finished HTML, so the text appears quickly and Google can read it.
5. The browser then loads the JavaScript for the parts that react to clicks.

This is the most important idea in modern Next.js:

- **Server components** run on the server and can read the database. Most sections are like this.
- **Client components** start with `"use client"`. They run in the browser and can react to clicks. Examples: `Navbar`, `ThemeToggle`, `RouteDemo`.

A section without content returns `null`, so visitors never see an empty title.

## 5. What happens when you save in the admin

Take "Edit project" as an example.

```mermaid
sequenceDiagram
  participant B as Browser (AdminForm)
  participant A as Server action (updateProject)
  participant D as Database
  B->>A: Sends the form
  A->>A: requireAdmin: are you signed in?
  A->>A: validate: are the values correct?
  A-->>B: No: sends back the first problem
  A->>D: Yes: saves the project
  A-->>B: Opens the list with a confirmation
```

A **server action** is a function that starts with `"use server"`. The browser can call it, but the code only runs on the server.

All sections share the same steps, so they are written once, in `src/lib/admin-actions.ts`. Each section only says what is special about it: its fields, its rules and its table. That is why all the folders in `src/app/admin/(dashboard)` look the same:

| File | Job |
| --- | --- |
| `page.tsx` | The list |
| `new/page.tsx` | The page to add an entry |
| `[id]/edit/page.tsx` | The page to edit one. `[id]` is replaced by the entry's id |
| `ProjectForm.tsx` | The form, used by both pages |
| `actions.ts` | Create, update and delete, on the server |

## 6. The login

1. You send your email and password.
2. The server finds the account and compares the password with its **hash**. A hash cannot be turned back into the password, so even someone who reads the database does not learn it.
3. The server creates a **token** (JWT), signs it with `SESSION_SECRET` and puts it in a cookie for 7 days.
4. Every admin page and every action calls `requireAdmin()`. Without a valid cookie you go back to the login page.

Details that make it safer:

- The cookie is `httpOnly`, so JavaScript in the page cannot read it.
- A wrong email and a wrong password give the same message and take the same time, so nobody can find out which emails exist.
- The check is in every page and not only in the layout, because Next.js does not run the layout again on each click.
- Changing `SESSION_VERSION` in `src/lib/auth.ts` signs everybody out.

## 7. The contact form

1. `Contact.tsx` shows the form. `contact-actions.ts` receives it.
2. There is a hidden field called `website`. People do not see it, but many spam bots fill it in. Then the message is dropped.
3. Zod checks the values.
4. The message is saved in `ContactMessage`.
5. `contact-email.ts` sends it to you with Resend. `reply_to` is the visitor's address, so you can just press Reply.

The message is saved **before** the email is sent. If the email fails, you still find the message in the admin.

## 8. Every folder and file

### Main folder

| File | Job |
| --- | --- |
| `package.json` | The commands and the list of packages |
| `package-lock.json` | The exact version of every package. Made by npm |
| `.env` | Your secret settings. Never on GitHub |
| `.env.example` | The same list without the secrets |
| `next.config.ts` | Next.js settings, such as the largest upload |
| `prisma.config.ts` | Tells Prisma where its files and the database are |
| `tsconfig.json` | TypeScript settings. It also makes `@/` mean `src/` |
| `eslint.config.mjs` | Rules for finding mistakes |
| `postcss.config.mjs` | Turns on Tailwind CSS |
| `AGENTS.md`, `CLAUDE.md` | Notes for AI coding tools |

### `prisma`

| File | Job |
| --- | --- |
| `schema.prisma` | Describes the tables |
| `migrations/` | The SQL that creates them |
| `seed.ts` | Creates the admin account (`npm run admin`) |
| `content.ts` | Adds your CV content (`npm run content`) |

### `public`

Files here have a direct address. `public/icon.png` opens at `/icon.png`.

| Folder or file | Content |
| --- | --- |
| `profile`, `logos`, `projects`, `cv` | Your photo, company logos, project pictures and the CV |
| `robots` | 3D models (`.glb`) and pictures of the robots |
| `videos` | The robots film and its cover |
| `icon.png`, `favicon.ico`, `apple-icon.png` | The icon in the browser tab and on phones |
| `uploads` | Old uploads from before Cloudinary |

### `src/app`: the pages

In Next.js, folders are addresses. `src/app/admin/(dashboard)/skills/page.tsx` is `/admin/skills`. A name in brackets, such as `(dashboard)`, groups files and is not part of the address.

| File | Job |
| --- | --- |
| `layout.tsx` | Around every page: font, title, description, theme |
| `page.tsx` | The home page |
| `globals.css` | The colours of both themes, buttons, fields and animations |
| `contact-actions.ts` | Receives the contact form |
| `error.tsx`, `not-found.tsx` | Shown when something fails or a page does not exist |
| `opengraph-image.jpg` | The picture shown when the link is shared |
| `robots.ts`, `sitemap.ts` | Tell Google what to read |
| `api/health/route.ts` | `/api/health` says if the database answers |
| `admin/(auth)/login` | The login page |
| `admin/(dashboard)` | The admin sections. `layout.tsx` adds the menu |

### `src/components/portfolio`: the public page

| File | Job |
| --- | --- |
| `Navbar`, `Footer`, `BackToTop` | Getting around the page |
| `Hero` | Name, photo and buttons |
| `Projects`, `RouteDemo` | The projects, and the route map |
| `Experience`, `Skills`, `Services`, `Education`, `Courses`, `Videos` | Sections from the database |
| `Teaching`, `Competition`, `Community` | Sections from `src/content/recruiter.ts` |
| `About` | The rest of your bio, and your languages |
| `RobotViewer` | Loads the 3D robots when you scroll near them |
| `Contact`, `ContactAlert`, `ContactSubmitButton` | The contact form |
| `Section`, `SocialLinks` | Small pieces used in several places |

### `src/components/admin`: the admin

| File | Job |
| --- | --- |
| `Sidebar`, `navigation.ts` | The menu and its list of links |
| `PageHeader` | The title and the main button |
| `EntryList`, `MessageList` | Lists |
| `AdminForm` | Sends a form, shows problems, keeps what you typed |
| `fields.tsx`, `FileField`, `TitleAndSlug` | The form fields |
| `DeleteButton` | Asks before deleting |
| `Notice` | The confirmation after saving |

### `src/components/robots`: the 3D viewer

| File | Job |
| --- | --- |
| `viewer.js` | Controls everything: buttons, camera, building, matches |
| `studio.js` | Materials, lights and loading the models |
| `arena.js` | The table, the ring and the stand |
| `sim.js` | The rules of the matches, without any 3D |
| `parts.js` | The list of parts. Made by a script, do not edit it |

### `src/lib`: shared code

| File | Job |
| --- | --- |
| `prisma.ts` | One shared connection to the database |
| `auth.ts` | The login cookie and `requireAdmin` |
| `admin-actions.ts` | The steps of every save and delete |
| `form-data.ts` | Reads text, numbers and dates from a form |
| `validation/` | The Zod rules, one file for each form |
| `upload.ts`, `upload-rules.ts`, `cloudinary.ts` | File uploads |
| `contact-email.ts` | Sends the email |
| `dijkstra.ts` | The shortest route algorithm |
| `date.ts`, `site-url.ts` | Dates, and the address of the site |
| `skill-icons.ts`, `social-icons.ts` | Which icon belongs to which name |

## 9. The interactive parts

### The route map

`RouteDemo.tsx` draws the map. `dijkstra.ts` finds the shortest route:

1. Give the start a distance of 0.
2. Take the closest place that is not finished.
3. For each neighbour, check if going through this place is shorter. If it is, remember the new distance and where you came from.
4. Repeat until you reach the goal, then follow the remembered places back.

"Close a road" removes one line of the map and runs the algorithm again.

### The two themes

`globals.css` gives every colour a name, such as `--paper` and `--ink`, with a light and a dark value. The switch writes `data-theme="dark"` on the page, and all the colours change together. `ThemeScript` runs before the page appears, so it never flashes in the wrong theme.

### The 3D robots

The code is large, so it is only downloaded when you scroll near it. If it cannot load, visitors see a text description of the robots.

## 10. The settings

| Name | What it is for | Without it |
| --- | --- | --- |
| `DATABASE_URL` | The address of the database | The site cannot load |
| `SESSION_SECRET` | Signs the login cookie | Nobody can sign in |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Read by `npm run admin` | You cannot create the account |
| `CLOUDINARY_...` | Uploads | You can save, but not upload |
| `RESEND_API_KEY`, `CONTACT_EMAIL` | Emails from the contact form | Messages are only in the admin |

Settings are secrets. On your PC they are in `.env`, and for the live site they are in Vercel. Changing `ADMIN_PASSWORD` in Vercel is not enough: the password only changes when `npm run admin` runs with that database.

## 11. How it goes online

1. You change the code and test it with `npm run dev`.
2. `git add`, `git commit` and `git push` send it to GitHub.
3. Vercel sees the push to `main`, runs `npm run build` and publishes it in about a minute.
4. If the build fails, the old version stays online.

To go back, open **Deployments** in Vercel and choose an older version.

## 12. How to change things

| You want to | Do this |
| --- | --- |
| Change a project, job, skill, photo or CV | Use the admin |
| Change teaching, languages, events or competition results | Edit `src/content/recruiter.ts` |
| Add the logo of a new company | Put it in `public/logos` and add it to `companies` in `recruiter.ts` |
| Change the colours | Edit the top of `src/app/globals.css` |
| Change the order of the sections | Move the lines in `src/app/page.tsx` |
| Add a column to a table | Edit `schema.prisma`, run `npx prisma migrate dev`, then add it to the validation, the form and the page |

**A good first exercise:** add a "role" to projects, for example "Solo project". Follow the last line of the table. You will touch every layer of the application once.

## 13. Interview questions

**Why Next.js and not only React?**
React alone runs in the browser and needs a separate server. Next.js gives me both, sends finished HTML, and lets a page read the database directly.

**How do you protect the admin?**
Passwords are hashed with bcrypt. The login is a signed, `httpOnly` cookie. Every page and action checks it on the server.

**Why do you check forms on the server if the browser already checks them?**
Anyone can send a request without using my page. The browser check helps the user, and the server check protects the data.

**What is a migration?**
A file with the SQL for one change in the tables. It keeps every database the same and shows how the tables changed over time.

**What was a difficult bug?**
Saving a project deleted its picture. The form did not send the picture's address, and the code read "missing" as "empty". Now the code knows three cases: a new file, remove the file, or leave it alone.

**What would you improve next?**
Limit login attempts, and add automatic tests that run on every push.

## 14. Small dictionary

| Word | Meaning |
| --- | --- |
| Component | A piece of the page, written as a function |
| Props | The values you give to a component |
| Server action | A server function that a form can call |
| Schema | A description of how data must look |
| Hash | A one-way fingerprint of a password |
| Cookie | A small value the browser sends with every request |
| Environment variable | A setting kept outside the code |
| Deploy | To publish a new version |
| Slug | A short name that is safe in an address |
| Seed | A script that puts the first data in a database |
