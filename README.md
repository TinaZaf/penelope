# Penelope Summer Club

Mobile-first website for Penelope Summer Club by Penelope Bakery & Roastery.
Plain HTML/CSS/JS — no build step.

## Pages
- `index.html` — Home
- `membership.html` — Tier 1 membership
- `venues.html` — Our venues
- `founders.html` — Founders Club (application-only) + application form
- `join.html` — Square sign-up buttons + waitlist form

## Before going live
1. **Square links** — open `assets/main.js` and fill in `SQUARE_LINKS` with the Square
   subscription link for Social ($39), Recipe ($9) and Recipe + Beans ($39). Founders Club ($249) is by
   application on `founders.html`: send accepted members their Square link directly.
2. **Sign-up forms** — create a free form at https://formspree.io, then paste its endpoint into
   `WAITLIST_ENDPOINT` in `assets/main.js`. Both the waitlist (Join page) and the free cold foam
   recipe sign-up (Home page) post there; the `list` field shows which one each person used.
3. **Venue addresses** — in `venues.html`, replace each "Address coming soon" (and venue names if you like).

## Publishing (free, GitHub Pages)
1. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Merge this branch into `main`. The workflow in `.github/workflows/pages.yml` deploys automatically.
3. Site appears at `https://<your-github-username>.github.io/penelope/`.
   (GitHub Pages is free for public repos; private repos need a paid plan — or use Netlify Drop below.)

**Alternative:** drag this folder onto https://app.netlify.com/drop for an instant free URL.

**Custom domain** (e.g. summerclub.penelope.com.au): Settings → Pages → Custom domain, then add a CNAME DNS record pointing to `<username>.github.io`.
