# Dhaafin — Personal Portfolio

A personal portfolio and CMS built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and **Drizzle ORM**, designed with a monochrome **Editorial Paper** (*Literary Minimalism*) aesthetic.

## Stack

- **Framework**: Next.js 16 (App Router, Turbopack, React Compiler)
- **Styling**: Tailwind CSS v4 with custom Editorial Paper theme tokens (`Newsreader` + `Inter`)
- **Database**: Drizzle ORM + Turso / LibSQL
- **Storage**: Vercel Blob (CV PDF delivery via `/cv`)
- **Admin CMS**: Built-in `/admin` dashboard for managing projects, experiences, certifications, documents, and AI assistant settings

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables in `.env.local` (database credentials, admin auth, Vercel Blob store ID, and optional AI/SMTP keys).
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — Start local development server
- `npm run build` — Build production bundle
- `npm run start` — Serve production build
- `npm run lint` — Run ESLint

> **Note (Turbopack Dev Cache)**: If Tailwind `@theme` updates in `src/app/globals.css` do not appear during `npm run dev`, clear `.next` and restart the dev server.

## Main Routes

- `/` — Editorial landing page (Hero, About, Education, Experience preview, Projects preview)
- `/projects` — Full published projects index
- `/experience` — Full professional experience timeline
- `/cv` — Direct PDF resume download/redirect
- `/admin` — Content management dashboard
