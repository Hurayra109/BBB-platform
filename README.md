# BBB Trust Directory Demo

A production-style BBB-inspired trust directory built with Next.js 16, React 19, Supabase, and Cloudflare R2.

## Features

- Public landing page and searchable business directory
- Business profile pages with trust status, contact details, hours, reviews, complaints, and inline quote requests
- Supabase authentication with role-based dashboards
- Regular user flows for reviews, complaints, and quote requests
- Business owner flows for profile editing, contacts, hours, media uploads, and quote responses
- Admin flows for users, businesses, verification, ratings, review moderation, and complaint moderation
- Cloudflare R2 file storage for public business media and private workflow attachments

## Tech Stack

- Next.js `16.2.4`
- React `19.2.4`
- Supabase SSR/Auth
- Cloudflare R2 via S3-compatible SDK
- Tailwind CSS 4
- ESLint 9

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create local environment values:

```bash
cp .env.example .env.local
```

3. Fill in `.env.local` with your Supabase and R2 credentials.

4. Run the development server:

```bash
npm run dev
```

5. Open `http://localhost:3000`.

## Useful Scripts

```bash
npm run dev        # Start local dev server
npm run lint       # Run ESLint
npm run preflight  # Check required env vars
npm run build      # Production build
npm run qa         # Preflight + production build
```

## Required Environment Variables

These are required locally and in Vercel:

```txt
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
R2_ACCOUNT_ID
R2_ACCESS_KEY_ID
R2_SECRET_ACCESS_KEY
R2_BUCKET_NAME
R2_PUBLIC_BASE_URL
```

Do not commit `.env.local` or any real secrets. `.env.example` is safe to commit because it only contains blank placeholders.

## Deploy To Vercel

1. Push this repository to GitHub.
2. In Vercel, create a new project from the GitHub repo.
3. Keep the framework preset as Next.js.
4. Use the default install/build commands unless you intentionally customize them:
   - Install Command: `npm install`
   - Build Command: `npm run build`
   - Output Directory: leave blank
5. Add all required environment variables in Vercel Project Settings.
6. Deploy.

See [VERCEL_DEPLOYMENT_NOTES.md](./VERCEL_DEPLOYMENT_NOTES.md) for a short deployment checklist.
