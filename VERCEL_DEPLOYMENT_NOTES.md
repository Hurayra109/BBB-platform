# Vercel Deployment Notes

## Required Environment Variables

Add these in Vercel Project Settings -> Environment Variables for Production, Preview, and Development as needed:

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

## Build Settings

Use the Vercel Next.js defaults:

```txt
Framework Preset: Next.js
Install Command: npm install
Build Command: npm run build
Output Directory: leave blank
Node.js: 20.x or newer
```

This project includes a Node engine requirement of `>=20.9.0`, matching the bundled Next.js requirements.

## Before Pushing To GitHub

Run:

```bash
npm run preflight
npm run lint
```

If you want a full production check locally, run:

```bash
npm run build
```

Do not commit `.env.local`, `.next`, `node_modules`, or `.DS_Store`; they are ignored.

## After Deployment

Check these routes on the live Vercel URL:

```txt
/
/directory
/login
/signup
/dashboard
```

Also open at least one `/business/[slug]` page from the directory and test the `Get a Quote` tab.
