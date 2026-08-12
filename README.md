# Nesti — Landing Page

The one-window operating system for real estate businesses. A conversion-focused
landing page built for the Nesti frontend assignment.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion (scroll/entry animations, respects `prefers-reduced-motion`)
- lucide-react (icons)

## Design concept

The whole pitch of Nesti is "everything in one window" — so the page is built around
a literal window-mullion motif (thin cross-dividers, framed viewports) instead of
generic SaaS gradients. The hero shows scattered tool tabs (spreadsheet, WhatsApp,
listing portal, email) converging into a single framed dashboard, echoed as
dividers and section frames throughout the page.

Palette: Ink navy, Blueprint blue, Paper (warm stone background), Brass accent,
muted Green for growth stats. Type: Space Grotesk (display), IBM Plex Sans (body),
IBM Plex Mono (labels/data — a nod to blueprint annotation).

Fonts are self-hosted via `@fontsource` (real font files installed as an npm
package) rather than fetched live from Google Fonts at build time — this avoids
build failures on networks/CI that can't reach `fonts.gstatic.com`.

## Structure (Attention → Action funnel)

1. **Hero** — what Nesti is, immediately
2. **Problem** — the cost of scattered tools (curiosity)
3. **Solution** — interactive tabbed product demo (understanding)
4. **Features** — supporting capabilities
5. **Social proof** — stats, testimonials, agency wordmarks (trust)
6. **Pricing** — plans and what you get (desire)
7. **Final CTA** — email capture (action)
8. **Footer**

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Nesti landing page"
git branch -M main
git remote add origin https://github.com/<your-username>/nesti.git
git push -u origin main
```

### 2. Deploy to Vercel

- Go to https://vercel.com/new
- Import the GitHub repo
- Framework preset: Next.js (auto-detected)
- No environment variables required
- Click Deploy

Alternatively, via CLI:

```bash
npm i -g vercel
vercel --prod
```

## Notes

- All copy (testimonials, agency names, metrics) is illustrative placeholder
  content for this design exercise, not real customer data.
- `app/robots.ts` and `app/sitemap.ts` use a placeholder domain
  (`nesti.example.com`) — update to the real production domain after deploying.
