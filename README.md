# Tax Maxx

Tax Maxx is a full-stack tax knowledge library built with Next.js App Router,
TypeScript, Tailwind CSS, and Supabase. It is designed for browsing and
organizing tax code concepts, not filing returns.

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Environment

Create `.env.local` from `.env.example` when connecting Supabase:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

When these values are absent, the app uses seeded in-memory sample data so the
UI and API routes still run locally.

## Supabase

Run `supabase/schema.sql` in your Supabase SQL editor to create the expected
tables, then run `supabase/seed.sql` to load the sample code library.

- `codes`
- `folders`
- `folder_codes`
- `saved_codes`

The `folder_codes` table uses a composite primary key on `(folder_id, code_slug)`
to prevent duplicate folder entries.

## Routes

- `/` - home with search, trending codes, and folder preview
- `/search` - searchable code list
- `/codes/[slug]` - structured code entry using slug-based routing
- `/folders` - folder list and create form
- `/folders/[id]` - folder detail with remove controls

## API Routes

- `GET /api/codes`
- `GET /api/codes/[slug]`
- `GET /api/search?q=`
- `POST /api/folders`
- `POST /api/folders/add-code`
- `DELETE /api/folders/remove-code`
- `POST /api/saved/toggle`

## Structure

- `src/app` - App Router pages and route handlers
- `src/components` - `CodeCard`, `FolderCard`, `SectionBlock`, forms, and controls
- `src/lib/supabaseClient.ts` - reusable Supabase client
- `src/lib/data.ts` - data access layer with Supabase and seeded fallback
- `src/lib/mockData.ts` - local sample code/folder data

## Scripts

```bash
npm run dev
npm run lint
npm run build
```

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
