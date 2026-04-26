# AMS Exam Database

A web application for UBC students to browse and download past exams from the AMS Tutoring archive.

## Stack

- Next.js 16 App Router
- React 19
- Tailwind CSS 4
- Supabase for Postgres and storage
- Vercel for hosting

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy the environment file and add your Supabase values from `Settings > API`:

```bash
cp .env.example .env.local
```

3. In Supabase SQL Editor, run:

- [supabase/schema.sql](/Users/markociric/Desktop/AMSDRAFT/supabase/schema.sql)
- [supabase/seed.sql](/Users/markociric/Desktop/AMSDRAFT/supabase/seed.sql) if you want sample courses

4. In Supabase Storage:

- Create a bucket named `exams`
- Set the bucket to `Public`
- Run [supabase/storage-policies.sql](/Users/markociric/Desktop/AMSDRAFT/supabase/storage-policies.sql)

5. Start the app:

```bash
npm run dev
```

## Access Model

- The login screen only checks whether the email ends in `@student.ubc.ca` or `@ubc.ca`.
- It does not verify ownership of the mailbox.
- `@ubc.ca` addresses are treated as admin inside the app UI.

## Deploying to Vercel

1. Push the repo to GitHub.
2. Import it into Vercel.
3. Add these environment variables in the Vercel project:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

4. Deploy.

## Notes

- Route protection is handled through [src/proxy.ts](/Users/markociric/Desktop/AMSDRAFT/src/proxy.ts).
- Uploaded exam files are stored in the `exams` bucket in Supabase Storage.
- This setup is intentionally lightweight and convenience-focused rather than secure identity verification.
