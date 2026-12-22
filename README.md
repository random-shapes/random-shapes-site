# Random Shapes

Band website built with [Astro](https://astro.build), deployed to GitHub Pages.

## Adding a gig

Add a markdown file to `src/content/gigs/` (e.g. `2027-03-05-the-venue.md`):

```md
---
date: 2027-03-05
venue: The Venue
city: Town
time: "20:00"          # optional
ticketUrl: https://... # optional
cancelled: false       # optional
---
Optional notes shown under the gig.
```

Gigs move to "Past" automatically once the date has passed (on the next build; the deploy
workflow also runs on every push to `main`). Edit files directly on GitHub and commit to publish.

## Development

```sh
npm install
npm run dev
```

## Deploying

1. In the repo, go to Settings → Pages and set Source to **GitHub Actions**.
2. Update `site` and `base` in `astro.config.mjs` to match your URL (for a user/org site or custom domain, remove `base`).
3. Push to `main`.
