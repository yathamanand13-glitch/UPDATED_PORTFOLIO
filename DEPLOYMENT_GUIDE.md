# Deployment Guide

This portfolio builds into a static production bundle in `dist/` using Vite (`npm run build`). It does not require a backend server or database to run, and contains no frontend API keys or secrets.

> **Status Note:** This repository is build-ready for production, and is not yet published to a custom domain. Follow one of the hosting options below to deploy it live.

---

## Pre-Deployment Checklist

1. Confirm your latest details in `src/data/*.ts`.
2. Confirm your portrait exists at `public/assets/profile/portrait.webp` and your resume PDF exists at `public/assets/documents/Yatham_Anand_Resume.pdf`.
3. Run a local verification build:
   ```bash
   npm install
   npm run lint
   npm run build
   ```
4. Test the compiled output locally before pushing:
   ```bash
   npm run preview
   ```

---

## Environment Configuration (Optional SEO Domain)

No environment variables are required for the portfolio to run.

Once you have a final production domain (or hosting URL), you can optionally configure:

- **`VITE_SITE_URL`**: Your full public base URL without a trailing slash (e.g., `https://yathamanand.dev`).
  - Sets `<link rel="canonical">` and `<meta property="og:url">` to your canonical domain.
  - Automatically generates `dist/sitemap.xml` during `npm run build`.
  - Automatically appends `Sitemap: <your-url>/sitemap.xml` to `dist/robots.txt`.

If `VITE_SITE_URL` is not set, the application safely falls back to the current browser origin at runtime without emitting any placeholder domain.

### Future Contact Form Endpoint (Optional)
Currently, the Contact form validates inputs client-side, formats an email draft, opens the visitor's default `mailto:` client, and provides a one-click **Copy Draft** fallback. If you later connect Formspree, EmailJS, or a custom serverless endpoint, add that public form ID or endpoint URL via a `VITE_*` environment variable rather than hardcoding credentials.

---

## Option 1: Deploy to Vercel (Recommended for Static Vite Apps)

1. Push this repository to GitHub.
2. Log in to [Vercel](https://vercel.com/) and click **Add New → Project**.
3. Import your GitHub repository.
4. Confirm the build settings (Vercel detects Vite automatically):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. *(Optional)* Under **Environment Variables**, add `VITE_SITE_URL` after you know your assigned `.vercel.app` or custom domain, then trigger a redeploy.
6. Click **Deploy**.

---

## Option 2: Deploy to Netlify

1. Push this repository to GitHub.
2. Log in to [Netlify](https://app.netlify.com/) and click **Add new site → Import an existing project**.
3. Select your GitHub repository and configure:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. *(Optional)* Under **Site configuration → Environment variables**, add `VITE_SITE_URL` once your Netlify URL or custom domain is active.
5. Click **Deploy site**.

---

## Option 3: Deploy to Render (Static Site)

1. Push this repository to GitHub.
2. Log in to [Render](https://dashboard.render.com/) and click **New + → Static Site**.
3. Connect your GitHub repository and set:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. *(Optional)* Add `VITE_SITE_URL` under **Environment** once your `.onrender.com` URL or custom domain is finalized, and trigger a manual deploy.
5. Click **Create Static Site**.

---

## Post-Deployment Verification

After publishing to your chosen platform:
- Open your live URL on desktop and mobile and verify all navigation links, the Hero portrait, the **Preview CV** modal, and **Download Resume**.
- Verify external links (GitHub profile and KnowledgeForest repository), `mailto:` and `tel:` actions, and the Contact **Copy** / **Copy Draft** buttons.
- Confirm `/favicon.svg`, `/robots.txt`, and `/assets/profile/portrait.webp` return HTTP `200`.
- If `VITE_SITE_URL` was set, verify `/sitemap.xml` is accessible and submit it in Google Search Console.
