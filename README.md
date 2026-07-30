# Divine Tax Services

Marketing website for Divine Tax Services — a Brooklyn, NY tax preparation business.
A fast, accessible, single-page React app with two selectable color themes, dark mode,
per-page SEO, and an automated deploy pipeline to Hostinger.

🌐 Live: **[divinetaxes.com](https://divinetaxes.com)**

## Tech stack

- **React 19** + **React Router 7** (client-side routing)
- **Vite 8** (dev server + build)
- Plain CSS with **CSS custom properties** for theming (no UI framework)
- **Formspree** for the contact form (no backend)
- **GitHub Actions → Hostinger (SSH/rsync)** for deployment

## Getting started

```bash
npm install        # install dependencies
npm run dev        # dev server with hot reload  → http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build  → http://localhost:4173
npm run lint       # run ESLint
```

> `npm run build` is exactly what the CI pipeline runs — if it passes locally, the deploy build will too. Use `npm run preview` for a final check before pushing, since it serves the real minified bundle.

## Project structure

```text
src/
├─ main.jsx            App entry
├─ App.jsx             Router + layout (Navbar, routes, Footer, ThemeSwitcher)
├─ siteConfig.js       Single source of truth: contact info + business hours
├─ index.css           Reset, theme tokens (palettes + dark mode), a11y styles
├─ App.css             Shared layout, navbar, footer, buttons, theme switcher
├─ components/
│  ├─ Navbar.jsx       Responsive nav with mobile menu
│  ├─ Footer.jsx       Reads contact/hours from siteConfig
│  ├─ Seo.jsx          Per-page <title>/<meta> (React 19 hoists into <head>)
│  ├─ ScrollToTop.jsx  Resets scroll on route change
│  └─ ThemeSwitcher.jsx Floating palette + light/dark control
└─ pages/              Home, About, Services, FAQ, Contact, Book, Upload,
                       NotFound (+ .css each)
```

### Booking & document upload

- **Book** (`/book`) is a self-contained scheduling widget: clients pick a date
  from a calendar, choose a 30-min slot, and enter their details. Open slots are
  generated from `bookingHours` / `slotMinutes` in [`src/siteConfig.js`](src/siteConfig.js)
  (keep those in sync with `businessHours`). Past dates, Sundays, and already-passed
  slots are disabled automatically.
- **Upload** (`/upload`) is a drag-and-drop document portal with client-side type/size
  validation (`.pdf`, images, Word, Excel; 25 MB/file, 15 files). Files are uploaded to a
  **private Supabase Storage bucket** (see setup below); after they land, the office is
  notified by email via Formspree (text only, so it works on Formspree's free plan).
- **Book** submits through the same Formspree endpoint as the contact form, tagged with a
  distinct `_subject` so requests are easy to triage.

### Supabase setup (document uploads)

The upload portal needs a Supabase project. Until it's configured the page shows a
"storage isn't connected" notice and uploads are disabled.

1. **Create a project** at [supabase.com](https://supabase.com) (free tier is fine).
2. **Create a Storage bucket** named `client-documents`. Leave it **Private** — these
   files contain PII (W-2s, SSNs) and must not be publicly readable.
3. **Add a Row Level Security policy** so anonymous website visitors can upload but not
   read or list. In the SQL editor:

   ```sql
   create policy "Anonymous document uploads"
     on storage.objects for insert
     to anon
     with check (bucket_id = 'client-documents');
   ```

   Do **not** add a `select` policy for `anon` — that keeps uploaded files unreadable from
   the browser. Staff download documents from the Supabase dashboard.
4. **Create the `submissions` table** so each upload is logged (name, email, file list,
   timestamp) for easy tracking. In the SQL editor:

   ```sql
   create table public.submissions (
     id             uuid primary key default gen_random_uuid(),
     created_at     timestamptz not null default now(),
     name           text not null,
     email          text not null,
     storage_folder text not null,
     file_paths     text[] not null
   );

   alter table public.submissions enable row level security;

   -- Visitors may record a submission, but cannot read anyone's:
   create policy "Anonymous can insert submissions"
     on public.submissions for insert
     to anon
     with check (true);
   ```

   Like the bucket, there's no `select` policy for `anon` — staff view submissions in the
   dashboard (Table Editor).
5. **Get your keys** under Project Settings → API: the *Project URL* and the *anon public*
   key. Copy `.env.example` to `.env` and fill them in:

   ```bash
   cp .env.example .env   # then edit VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY
   ```
6. **For deploys**, add the same two values as GitHub repository secrets
   (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) — the deploy workflow injects them into
   the build.

> The anon key is a *public* key designed to ship in the browser bundle; access is gated by
> the RLS policy above, not by hiding the key.

#### Handing the project off to the client

Set everything up under your own Supabase account now. When the site is finished, transfer
ownership via **Project Settings → General → Transfer project** into the client's
organization (or add them as an org Owner and remove yourself). The Project URL and anon key
**don't change on transfer**, so the live site keeps working with no code change or redeploy
— just move the GitHub secrets if the repo also changes hands.

## Editing content

- **Contact info & business hours** live in [`src/siteConfig.js`](src/siteConfig.js).
  Update them there once — the Footer and Contact page both read from it.
- **Page copy** lives in each page component under `src/pages/` (most content is in
  data arrays at the top of the file, e.g. `services`, `faqs`, `values`).
- **Per-page SEO** (title + description) is set via the `<Seo>` component near the
  top of each page.
- **Structured data & social tags** (JSON-LD `LocalBusiness`, Open Graph) are static
  in [`index.html`](index.html). ⚠️ If you change the phone/address, update them in
  **both** `siteConfig.js` and the JSON-LD block (static HTML can't read the JS config).

## Theming

Colors are driven by two independent attributes on `<html>`:

| Attribute       | Values                | Controls                |
| --------------- | --------------------- | ----------------------- |
| `data-palette`  | `classic` \| `patriot`| Brand + accent hues     |
| `data-mode`     | `light` \| `dark`     | Surface/text brightness |

- **Classic** = navy + gold. **Patriot** = white / blue / red.
- All colors are CSS custom properties defined in [`src/index.css`](src/index.css)
  (`:root` for Classic light, `[data-palette="patriot"]` and `[data-mode="dark"]` for
  the variants). To tweak a palette, edit those token values.
- The floating **ThemeSwitcher** lets users flip palette and dark mode; the choice is
  saved to `localStorage`. An inline script in `index.html` applies the saved theme
  before first paint to avoid a flash.

To **lock in a single palette** later: set the default `data-palette` and remove the
palette buttons from `ThemeSwitcher.jsx` (keep the dark-mode toggle).

## Deployment

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml),
which builds the site and uploads `dist/` to Hostinger over SSH (rsync).

**Required GitHub repository secrets** (Settings → Secrets and variables → Actions):

| Secret                   | Value                                          |
| ------------------------ | ---------------------------------------------- |
| `SSH_PRIVATE_KEY`        | Private key whose public half is in Hostinger's SSH keys |
| `SSH_HOST`               | Hostinger SSH host / IP                        |
| `SSH_USER`               | Hostinger SSH username                         |
| `SSH_PORT`               | Hostinger SSH port (usually `65002`)           |
| `VITE_SUPABASE_URL`      | Supabase project URL (see Supabase setup above) |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon public key                       |

Notes:

- **SPA routing:** [`public/.htaccess`](public/.htaccess) (Apache, for Hostinger) and
  [`vercel.json`](vercel.json) rewrite unknown paths to `index.html` so deep links and
  refreshes work. `.htaccess` ships inside `dist/` automatically.
- **Caching:** Hostinger's LiteSpeed cache can serve a stale page after a deploy. If an
  update doesn't appear, confirm it's cache by loading `divinetaxes.com/?x=1` (a cache
  miss), then purge the cache in hPanel.
- **Manual deploy (backup):** `npm run build`, then
  `tar -a -cf divine-tax-site.zip -C dist .` and upload the zip via Hostinger File
  Manager. (Use `tar`, not Windows zip, so `.htaccess` and forward-slash paths survive.)

## Accessibility & SEO

- Semantic landmarks, skip-to-content link, visible keyboard focus (`:focus-visible`)
- `aria-expanded` on the nav and FAQ toggles; decorative emoji marked `aria-hidden`
- `prefers-reduced-motion` honored; `prefers-color-scheme` sets the initial mode
- Distinct per-page titles/descriptions, Open Graph tags, and `LocalBusiness` JSON-LD
