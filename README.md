# Recipe Vault

Recipe Vault is a personal web app for saving recipes found in short-form videos such as Facebook Reels, TikTok, YouTube Shorts, and Instagram.

This project is built with:

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase Postgres
- Vercel

## Features

- Single-password app unlock
- Add recipe
- Edit recipe
- Delete recipe
- Recipe list with newest-first sort
- Search by title or note
- Filter by one tag
- Pagination with 20 recipes per page
- Recipe detail page
- Open source URL in a new tab
- EN / VI UI toggle

## Requirements

- Node.js 20+
- A Supabase project
- A Vercel project for deployment

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

Required variables:

- `NEXT_PUBLIC_APP_URL`
- `APP_PASSWORD`
- `APP_SESSION_SECRET`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

## Database setup

Run the SQL in [sql/schema.sql](./sql/schema.sql) inside the Supabase SQL editor.

This creates:

- the `recipes` table
- indexes for sorting, tags, and source URL
- an `updated_at` trigger
- a helper function for distinct tags

## Local development

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Verification commands:

```bash
npm run typecheck
npm run lint
npm run build
```

## Routing

- `/unlock` - unlock screen
- `/recipes` - recipe list
- `/recipes/new` - create recipe
- `/recipes/[id]` - recipe detail
- `/recipes/[id]/edit` - edit recipe

## Access model

This V1 app does not use user-level login.

Instead:

- the entire app is protected by one `APP_PASSWORD`
- the password creates a signed session cookie
- all database access happens on the server with the Supabase service role key

Do not expose `SUPABASE_SERVICE_ROLE_KEY` to the client.

## Deploy to Vercel

1. Push the repo to GitHub.
2. Import the repo into Vercel.
3. Add all environment variables from `.env.example`.
4. Deploy.
5. Open the deployed URL and verify unlock, CRUD, search, filter, and pagination.

## Scope limits

V1 intentionally does not include:

- user accounts
- multi-user sharing
- video download or scraping
- image upload
- AI summary
- nutrition calculation
- import or export

## Notes

- UI is optimized primarily for Chrome desktop and Chrome on Android.
- Dates are rendered using the browser's local timezone.
- Notes are plain text only and preserve line breaks.
