# SAVA Technical Institute Portal

Student & staff portal for SAVA Technical Institute, built with Next.js (App
Router) and Supabase. Supports four roles — Super Admin, Admin, Teacher,
Student — with full row-level-security backed access control, and ships with
English, Kurdish, and Arabic (RTL) translations plus dark/light themes.

This is **Step 1** of the build: authentication, roles, protected routes, and
the ported cinematic/glassmorphism UI. Later steps (dashboards, academics,
messaging, attendance, payments, etc.) build on top of this foundation.

## 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and create a new project.
2. In **Project Settings → API**, copy the **Project URL** and **anon public**
   key. Copy the **service_role** key too (keep it secret).
3. In **Authentication → URL Configuration**, set the Site URL to your app's
   URL (e.g. `http://localhost:3000` while developing) and add
   `{site_url}/auth/callback` as a redirect URL.

## 2. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in `.env.local` with the values from step 1:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

## 3. Run the database migration

Open the Supabase SQL editor (or use the Supabase CLI) and run
`supabase/migrations/0001_init.sql`. This creates:

- the `app_role` enum (`super_admin`, `admin`, `teacher`, `student`)
- `profiles` and `user_roles` tables
- a trigger that provisions a `student`/`teacher` profile + role on signup
  (public signup cannot grant `admin`/`super_admin` — those are assigned
  manually, e.g. directly in the database, by an existing admin)
- RLS policies enforcing the role hierarchy on every table

If you're using the Supabase CLI instead:

```bash
supabase link --project-ref your-project-ref
supabase db push
```

## 4. Install dependencies and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). New accounts created via
the sign-up form default to the `student` or `teacher` role. To create the
first `super_admin`, sign up normally, then update that user's row in the
`user_roles` table directly in Supabase.

## Tech stack

- Next.js 16 (App Router, Turbopack)
- TypeScript
- Tailwind CSS v4
- Supabase (Postgres, Auth, RLS) via `@supabase/supabase-js` + `@supabase/ssr`

## Project structure

- `src/proxy.ts` — session refresh + route protection (redirects signed-out
  users away from `/dashboard/*`, signed-in users away from `/login`/`/signup`)
- `src/lib/supabase/` — browser and server Supabase clients
- `src/lib/auth.ts` — `getCurrentUser()` helper combining `profiles` + `user_roles`
- `src/lib/i18n/` — language dictionaries (en/ku/ar) and cookie-based switching
- `src/app/dashboard/*` — role-specific dashboard routes, each guarded by role
- `supabase/migrations/` — SQL schema and RLS policies
