# High Level

The website for **High Level**, a full-service digital studio in Skopje, North Macedonia, working with clients across Europe and the Balkans.

**Live:** [highlevel.mk](https://highlevel.mk) · **Portfolio:** [work.highlevel.mk](https://work.highlevel.mk)

![High Level](./public/logo.png)

## About

A single-page marketing site with a monochrome, editorial look: heavy Helvetica type, silver gradient headlines, floating 3D objects and scroll-driven motion. The site is available in three languages:

| Language | URL |
|---|---|
| English | [highlevel.mk](https://highlevel.mk) |
| Macedonian | [highlevel.mk/mk](https://highlevel.mk/mk) |
| Albanian | [highlevel.mk/sq](https://highlevel.mk/sq) |

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 + `app/globals.css` |
| Animation | GSAP + ScrollTrigger, Lenis smooth scroll |
| 3D | three.js (portfolio globe wall, vendored in `public/wall/lib`) |
| Forms | Formspree |
| Hosting | Vercel (auto-deploys from `main`) |
| DNS | zemi.mk |

## Features

- Hero with floating 3D objects, scroll parallax and a floating gradient headline
- Services wheel, approach timeline and pinned scroll sequences
- "See our work": a live three.js globe wall of portfolio screenshots linking to work.highlevel.mk
- Contact form (Formspree)
- English, Macedonian and Albanian versions, each with the correct `<html lang>`
- SEO: per-language titles and descriptions, canonical URLs, `hreflang` alternates, `sitemap.xml`, `robots.txt`, generated Open Graph image, and `ProfessionalService` structured data
- Responsive from 320px, with separate motion tuning for touch devices and `prefers-reduced-motion`

## Running locally

```bash
git clone https://github.com/rronnnnn/highlevel.git
cd highlevel
npm install
echo 'NEXT_PUBLIC_FORMSPREE_ENDPOINT=<your Formspree URL>' > .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or `/mk`, `/sq`).

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

### Environment variables

| Variable | Used for |
|---|---|
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Where the contact form sends messages |

## Editing text

All copy lives in one file per language. Change the text there; the components pick it up automatically.

```
lib/i18n/en.ts   English
lib/i18n/mk.ts   Macedonian
lib/i18n/sq.ts   Albanian
lib/i18n/types.ts  the shape every language file must follow
```

Page titles and descriptions for search engines are in the `seo` block of each file. Business details for Google (phone, areas served) are in `lib/seo.ts`.

## Project structure

```
app/
  (en)/              English site at /  (its own root layout)
  (intl)/[lang]/     Macedonian and Albanian sites at /mk and /sq
  sitemap.ts         sitemap.xml with language alternates
  robots.ts          robots.txt
  opengraph-image.tsx  share image
  global-not-found.tsx 404 page
components/          page sections (Hero, ServicesSection, Footer, ...) and SiteShell
lib/i18n/            translations
lib/seo.ts           metadata and structured data
public/              logo, hero objects, portfolio wall
```

Each language has its own root layout so the `<html lang>` attribute is right; that is why `experimental.globalNotFound` is enabled in `next.config.ts`.

## Selected work featured on the site

- [Studio Melisa](https://studiomelisa.com): online booking for a beauty studio
- [InnTrack](https://inntrackpage.vercel.app): reservations and housekeeping for small hotels
- [Pop Off](https://popoff.mk): online shop
- [Motion](https://motionfitness.vercel.app): fitness landing page

More at [work.highlevel.mk](https://work.highlevel.mk).

## Contact

mkhighlevel@gmail.com · +389 77 703 222 · [@highlevel.mk](https://instagram.com/highlevel.mk)
