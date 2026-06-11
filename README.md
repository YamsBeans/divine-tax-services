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
- **GitHub Actions → Hostinger (FTP)** for deployment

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
└─ pages/              Home, About, Services, FAQ, Contact, NotFound (+ .css each)
```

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
which builds the site and uploads `dist/` to Hostinger over FTP.

**Required GitHub repository secrets** (Settings → Secrets and variables → Actions):

| Secret         | Value                          |
| -------------- | ------------------------------ |
| `FTP_SERVER`   | Hostinger FTP host / IP        |
| `FTP_USERNAME` | FTP account username           |
| `FTP_PASSWORD` | FTP account password           |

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
