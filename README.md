# Places Pilates: website mockup (Phase 1)

A responsive React + Vite concept site for Places Pilates (Skylar Soehner). Booking is a **prototype**: nothing is reserved and no payment is processed.

- Research, audit, platform comparison, strategy, discovery questions, roadmap: [`docs/RESEARCH.md`](docs/RESEARCH.md)
- Image and brand asset sources and licensing: [`docs/ASSETS.md`](docs/ASSETS.md)

## Develop

```sh
pnpm install
pnpm dev
pnpm build        # type-check and build to dist/
```

## Deploy a Cloudflare preview

`wrangler.jsonc` serves `dist/` as static assets with single-page-app fallback.

```sh
pnpm build
npx wrangler versions upload   # preview URL, does not change production
```

## Where things live

- `src/content.ts`: copy, class styles, memberships and packs, studio hours
- `src/booking/provider.ts`: chooses what the Schedule page shows: Skylar's Momence schedule (set `hostId`), live Acuity booking, the prototype, or an embed or link
- `src/pages/`: Home, About, Classes, Book (Schedule), Pricing, Studio (visiting and instructor rentals), Community, Contact
- `src/styles/`: brand tokens (`theme.css`) and site styles (`site.css`)
- Engineering components (form fields, radio cards, chips, accordion, header with mobile menu, skip link) come from the pinned `@mwilliams/ui` package in `vendor/`

## Coming-soon page (placespilates.com)

`coming-soon/` is the only thing served at placespilates.com: a single static page, deployed as its own Worker (`places-pilates-coming-soon`). The website concept above stays off the domain until Skylar approves it.

```sh
cd coming-soon
npx wrangler deploy --config wrangler.preview.jsonc   # private review link on workers.dev, no domain
npx wrangler deploy                                    # live: attaches placespilates.com and www.placespilates.com
```

www.placespilates.com redirects to placespilates.com through a Redirect Rule on the zone.
