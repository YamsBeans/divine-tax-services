# Divine Tax Services — Backlog

Outstanding work for the website. Check items off as they're done.

---

## 🔴 Priority — accounts & setup (hand-off to Felix & Happy)

- [ ] **Set up the `info@divinetaxes.com` inbox.** This address is referenced in
      `siteConfig.js`, the footer, and the contact page. Create it as a Hostinger
      email account (or a forwarder) so mail actually lands somewhere.
- [ ] **Create Formspree account(s) for Felix & Happy** so they own/control form
      submissions (contact, booking, document-upload notifications).
  - Currently **all forms post to one shared endpoint** (`xpqerbea`) in
    `Contact.jsx`, `Book.jsx`, and `Upload.jsx`.
  - Decide: one shared account, or **separate endpoints per person/office**.
  - Update the `FORMSPREE_ENDPOINT` constant in each of those files.
- [ ] **Create Supabase project(s) for Felix & Happy** so they own the document
      storage (client W-2s, etc.).
  - Follow the Supabase setup in `README.md` (private `client-documents` bucket,
    RLS insert-only policy, `submissions` table).
  - Transfer the project to their org (Project Settings → Transfer project).
  - Update `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` in `.env` **and** the
    GitHub repo secrets.

---

## ✅ Content to confirm with Felix & Happy

- [ ] **Verify the services list** on the site with Felix and Happy
      (Services page cards + the consultation types in `Book.jsx`).
- [ ] **Confirm professional ↔ office assignment** (carousel + booking).
      Currently *guessed* in `About.jsx`: Felix → Utica Ave, Happy → Rutland Rd.
      Correct, or swap? (flagged with `TODO`).
- [ ] **Confirm display names** — Felix's and Happy's names are first-name
      placeholders in `About.jsx` (`TODO: confirm full name`).
- [ ] **Confirm hours per office** — both offices currently share one set of
      `businessHours` / `bookingHours` in `siteConfig.js`. Split per location if
      they differ.

---

## 🌐 Data accuracy & SEO

- [ ] **Reconcile the email address.** `index.html` JSON-LD still says
      `info@divinetaxservices.com`; `siteConfig.js` uses `info@divinetaxes.com`.
      Pick the real one and make them match.
- [ ] **Update structured data for two locations.** The `LocalBusiness` JSON-LD
      in `index.html` lists a single address/phone (Utica Ave). Add the Rutland Rd
      office (or model each office as a `department` / separate `LocalBusiness`).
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

- [ ] **Tie booking to the professional** — label location cards like
      "Rutland Rd — with Happy" once the office assignment is confirmed.
- [ ] **Optimize Happy's headshot further** if desired (173 KB vs Felix's 28 KB);
      a tighter crop to her face would shrink it and improve framing.
- [ ] Lock in the final **theme/palette** and remove any unused theme assets.
- [ ] Review remaining marketing copy (About / Services) for any leftover generic
      placeholder text now that there are two real professionals.
