# Random Shapes

Band website built with [Astro](https://astro.build), deployed to GitHub Pages.

## Adding a gig

All gigs live in one file, `src/content/gigs.md`. Add a block (order doesn't matter):

```md
## 2027-03-05 | the venue | town
time: 20:00
link: https://...
tickets: https://...
cancelled: yes

Optional free text shown under the gig. Blank line = new paragraph.
```

`time`, `link`, `tickets`, `cancelled` and the free text are all optional. The `tickets` URL is
displayed as a "tickets" link. The `key: value` lines must come
directly under the heading. A malformed block fails the build with a message saying which one.

Gigs move to "Past" automatically once the date has passed (on the next build; the deploy
workflow also runs on every push to `main`). Edit the file on GitHub and commit to publish.

## Development

```sh
npm install
npm run dev
```

## Deploying

1. In the repo, go to Settings → Pages and set Source to **GitHub Actions**.
2. Update `site` and `base` in `astro.config.mjs` to match your URL (for a user/org site or custom domain, remove `base`).
3. Push to `main`.
