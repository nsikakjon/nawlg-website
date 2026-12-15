# NAWL/G website

Static site for the Nigerian Army Welfare Limited by Guarantee, built with [Astro](https://astro.build).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Content

| What | Where |
| --- | --- |
| Estates (order, pricing, forms) | `src/data/estates.ts`. Estates with a `priority` are pinned to the top in that order. |
| Estate photos | `public/images/estates/<slug>/`. Files are read automatically and sorted by name; the first is the cover. A name containing `site-` puts the photo under "Construction progress". `thumb/` holds 760px copies used in grids. |
| PDF application forms | `public/forms/`, linked from `forms` in `estates.ts`. |
| Leadership & team | `src/data/team.ts`, photos in `public/images/team/`. |
| Other copy | `src/data/content.ts`, `src/data/site.ts`. |

### Adding photos

`scripts/estates.mjs` resizes originals into the estate folders, and `scripts/headshots.mjs` crops portraits so every face has the same eye line and head size. Both are run with Node (`sharp` comes with Astro); edit the file lists at the top first.

## Forms

Each estate page has its own subscription form. By default it opens a pre-filled email to `info@nawlg.army.mil.ng`. To receive submissions directly, set `PUBLIC_FORM_ENDPOINT` (e.g. a Formspree or CRM webhook URL) in the Vercel project's environment variables and redeploy.

## SEO

- Per-page titles, descriptions, canonical URLs, Open Graph/Twitter cards.
- JSON-LD: Organization, WebSite, ItemList of estates, Residence + BreadcrumbList per estate.
- `sitemap-index.xml` and `robots.txt`.
- Vercel preview deployments are automatically `noindex`; only production is indexed.
- Canonical domain defaults to `https://nawlg.army.mil.ng`. Set `SITE_URL` on Vercel if the final domain differs.

## Deploying

Import the repository in Vercel (framework preset: Astro). Every pull request gets a preview URL. Point the mil.ng domain at the Vercel project only when ready to go live.
