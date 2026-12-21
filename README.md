# Chinenye & Ikechukwu — Wedding Invitation

A readable React + Vite + Tailwind CSS v4 wedding website with a CSS envelope animation and Supabase RSVP storage.

## 1. Add the hero photograph

Copy your photo into:

`src/assets/wedding-picturestest.png`

The image is imported at the top of `src/App.jsx`. Keep this exact filename, or update the import if you choose another name.

## 2. Run the website

Open the project folder containing `package.json` in VS Code, then run:

```bash
npm install
npm run dev
```

## 3. Connect Supabase

1. Create a project at https://supabase.com.
2. In the Supabase dashboard, open SQL Editor.
3. Run the SQL in `supabase/001_create_rsvps.sql`.
4. Open Project Settings > API (or the Connect panel).
5. Copy the Project URL and the publishable/anon key.
6. Copy `.env.example` and rename the copy to `.env`.
7. Fill in the two values:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
```

8. Save `.env` and restart Vite:

```bash
npm run dev
```

Never use the Supabase `service_role` key in frontend code or a `VITE_` variable.

## 4. Test the RSVP

Submit a test RSVP on the website. In Supabase, open Table Editor > rsvps and confirm that the new record appears.

Row Level Security is enabled. Public visitors can submit a response but cannot read, update or delete other guests' records. View submissions in the Supabase dashboard.

The current version does not send email confirmations. It stores responses in PostgreSQL. Email notifications can be added separately.

## 5. Deploy

1. Push the project to GitHub.
2. Import the repository at https://vercel.com.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under Vercel Project Settings > Environment Variables.
5. Deploy, then test an RSVP on the public website.

## Update the wedding information

Edit `src/weddingData.js` to change the couple's details, date, venue, story and schedule.

## Main files

- `src/App.jsx` — homepage layout and hero photograph.
- `src/components/Envelope.jsx` — envelope and opening animation.
- `src/components/RSVP.jsx` — RSVP form and Supabase insert.
- `src/lib/supabase.js` — Supabase client.
- `src/styles.css` — readable styling, animation and responsive breakpoints.
- `supabase/001_create_rsvps.sql` — RSVP table and Row Level Security policy.
