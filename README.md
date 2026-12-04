# Bottle + Rye

Website for Bottle + Rye, a natural wine bar in Brixton Village, London.

It's a single page made of seven full-screen slides: Home, About, Residency, Menus, Events,
Visit and Newsletter. Visitors move through them sideways with a swipe, the mouse wheel,
the arrow keys or the menu. Each slide has its own link (`/#menus`, `/#visit`…), so you can
share a link straight to the menu.

Live site: <https://alexwilder-dev.github.io/bottle-rye/>

## Stack

- [Next.js 16](https://nextjs.org) (App Router), exported as a static site
- React 19, TypeScript 6
- [Tailwind CSS 4](https://tailwindcss.com)
- Hosted on GitHub Pages, deployed by GitHub Actions

There is no backend, database or CMS. All the content lives in two TypeScript files (see
below) and the site is rebuilt whenever they change.

## Getting started

You need Node.js 20.9 or newer (the version in `.nvmrc` is the one CI uses).

```bash
npm install
```

```bash
npm run dev
```

Open <http://localhost:3000>.

### Scripts

| Command             | What it does                                                    |
| ------------------- | --------------------------------------------------------------- |
| `npm run dev`       | Development server with hot reload                              |
| `npm run build`     | Static export into `out/`                                       |
| `npm run preview`   | Serves `out/` at <http://localhost:4173>, like GitHub Pages     |
| `npm run lint`      | ESLint                                                          |
| `npm run typecheck` | TypeScript                                                      |
| `npm run check`     | Lint, typecheck and build: run this before pushing              |

To preview exactly what GitHub Pages serves, build and preview with the base path:

```bash
NEXT_PUBLIC_BASE_PATH=/bottle-rye npm run build && NEXT_PUBLIC_BASE_PATH=/bottle-rye npm run preview
```

Then open <http://localhost:4173/bottle-rye/>.

## Editing content

Almost everything a visitor reads comes from two files:

**`lib/site.ts`**: the business details:

- name, address, email, Instagram
- opening hours (used for the hours table, the "Open now" badge and search engines)
- happy hour days, times and prices
- booking and newsletter settings (see below)
- service charge and allergy notes

**`lib/content.ts`**: what changes from season to season:

- the chef residency
- the food menu
- the wine list, cocktails and other drinks
- events (dated events disappear by themselves once their date has passed)

Change a value, run `npm run dev` to check it, then commit. The site redeploys when the
change reaches `master`.

The downloadable drinks menu is `public/drinks-menu.pdf`. If you replace it, update the wine
list in `lib/content.ts` to match.

### Bookings

Until a booking provider is set up, the "Book your evening" form opens the visitor's email
app with a ready-written table request to `site.email`. To send people to a booking system
(OpenTable, SevenRooms, Resy…) instead, put its link in `site.booking.url` in
`lib/site.ts`. The form then becomes a button to that page.

### Newsletter

The sign-up form works the same way: with no provider it opens a pre-filled email. To send
sign-ups straight to Mailchimp, Buttondown or similar, set `site.newsletter.formAction` to
the provider's form URL, and `emailField` to the name the provider gives its email field.

## Images

Photos live in `public/images/` as AVIF and WebP in several widths, and are listed in
`lib/images.ts` with their alt text. GitHub Pages can't resize images on the fly, so the
sizes are made in advance:

```bash
python3 scripts/build-images.py path/to/photo.jpg hero 640,960,1280,1920,2400
```

That writes `public/images/hero-640.avif`, `hero-640.webp` and so on, and prints the entry
to paste into `lib/images.ts`. It needs Python 3 and Pillow 11.3+ (`pip install pillow`).

> **Placeholder photos:** the hero, residency and cocktail-pour images are stock photos from
> Unsplash. Replace them with real photos of the bar and the food when you have them. The
> team, shopfront, martini and bottle photos are the bar's own.

The logo is `public/logo.svg`, and the same shape is inlined in
`components/brand/LogoSymbol.tsx`. The favicon, app icons and social sharing image are in
`app/` (`icon.svg`, `favicon.ico`, `apple-icon.png`, `opengraph-image.jpg`).

## Project layout

```
app/                  Page, layout, metadata, icons, sitemap, robots, 404
components/
  deck/Deck.tsx       The sideways slide deck: scrolling, wheel, keys, links, focus
  slides/             One file per slide
  Navigation.tsx      Top bar and mobile menu
  DrinksDialog.tsx    Full drinks list
lib/
  site.ts             Business details and settings
  content.ts          Menus, wine list, residency, events
  hours.ts            Opening hours and "open now" (always London time)
  images.ts           Photo list and alt text
  slides.ts           Slide order, names and colours
public/               Images, logo, drinks PDF
scripts/              Image builder and local preview server
studio/               Unused Sanity CMS schemas (see studio/README.md)
```

## Accessibility and performance

- Works with keyboard only, and with screen readers: real headings, labelled tabs and
  dialogs, a skip link, and announcements when the slide changes.
- Respects "reduce motion": no animations, no custom cursor.
- Without JavaScript the slides stack into one long, readable page.
- Text colours meet WCAG AA contrast.
- Photos are AVIF/WebP at several sizes, and fonts are self-hosted by Next.js.

## Deployment

Every push to `master` runs `.github/workflows/deploy.yml`: install, lint, typecheck, build,
then publish to GitHub Pages. The base path (`/bottle-rye`) and site URL are read from the
Pages settings, so adding a custom domain later needs no code change. Pull requests and other
branches get the same checks without deploying (`.github/workflows/ci.yml`).

Dependabot opens monthly pull requests to keep dependencies and actions up to date.
