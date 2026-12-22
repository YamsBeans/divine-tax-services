# Divine Tax Services — Backlog

Outstanding work for the website. Check items off as they're done.

---

## 🔴 Priority — accounts & setup (hand-off to Felix)

- [ ] **Set up the `info@divinetaxes.com` inbox.** This address is referenced in
      `siteConfig.js`, the footer, and the contact page. Create it as a Hostinger
      email account (or a forwarder) so mail actually lands somewhere.
- [ ] **Create a Formspree account for Felix** to own/control form
      submissions (contact, booking, document-upload notifications).
  - Currently **all forms post to one shared endpoint** (`xpqerbea`) in
    `Contact.jsx`, `Book.jsx`, and `Upload.jsx`.
  - Update the `FORMSPREE_ENDPOINT` constant in each of those files.
- [ ] **Create a Supabase project for Felix** to own the document
      storage (client W-2s, etc.).
  - Follow the Supabase setup in `README.md` (private `client-documents` bucket,
    RLS insert-only policy, `submissions` table).
  - Transfer the project to their org (Project Settings → Transfer project).
  - Update `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` in `.env` **and** the
    GitHub repo secrets.

---

## ✅ Content to confirm with Felix

- [ ] **Verify the services list** on the site with Felix
      (Services page cards + the consultation types in `Book.jsx`).
- [ ] **Confirm display name** — Felix is a first-name placeholder in
      `About.jsx` (`TODO: confirm full name`).
- [ ] **Confirm office hours** — `businessHours` / `bookingHours` in
      `siteConfig.js`.

---

## 🌐 Data accuracy & SEO

- [ ] **Reconcile the email address.** `index.html` JSON-LD still says
      `info@divinetaxservices.com`; `siteConfig.js` uses `info@divinetaxes.com`.
      Pick the real one and make them match.
- [ ] Keep the JSON-LD phone/address in sync with `siteConfig.js` (static HTML
      can't read the JS config — documented in `README.md`).

---

## 🚀 Deployment & infrastructure

- [ ] **Stabilize the deploy.** FTP from GitHub Actions kept timing out; an
      SSH/rsync setup was drafted then reverted to FTP. Decide on a reliable
      method (SSH/rsync recommended) and lock it in.
- [ ] After each deploy, remember the **LiteSpeed cache** can serve a stale page —
      verify with `divinetaxes.com/?x=1`, then purge in hPanel if needed.
- [ ] Remove `vercel.json` if it's still present (Hostinger ignores it — dead weight).

---

## ✨ Polish / nice-to-have

- [ ] Lock in the final **theme/palette** and remove any unused theme assets.
- [ ] Review remaining marketing copy (About / Services) for any leftover generic
      placeholder text.
