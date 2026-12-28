# Corner Store

A free Astro theme for cafes, delis, bakeries, and corner markets. Receipt paper, deli green, and a striped orange awning, with bold sign-lettering headings, a monospace hours strip, and prices set like a menu board.

It ships with two content sets. The general set is Square Deal, a neighborhood deli and corner market with a coffee counter. The dispensary set is Square Deal as a neighborhood dispensary with two shops, an age gate, a menu embed slot, and a compliance footer. Pick one in a single config file.

- [Live demo (deli and market)](https://heydoobie.com/demo/corner-store/)
- [Live demo (dispensary)](https://heydoobie.com/demo/corner-store/dispensary/)
- [Theme page](https://heydoobie.com/themes/corner-store/)

## Features

- Astro 7, static output, and no client framework. The only JavaScript is a few lines for the age gate and a few that work out the hours strip.
- An hours strip at the top of every page that says "Open today until 7 PM" (or when you open next), worked out in the visitor's browser in your shop's time zone, so a static build never goes stale.
- A menu built from one JSON file, with sections, prices, notes, and a "Most Ordered" style tag. Mark one section to sit on the dark deli board.
- Order-ahead and catering pages with buttons that point to your ordering link (Toast, Square, ChowNow, or just your phone).
- Every page has a title, description, canonical URL, Open Graph image, and JSON-LD. The deli set marks the business as a `Restaurant` with `servesCuisine`, a menu link, opening hours, and coordinates, and the menu page adds `Menu` schema with every item and price. The dispensary set adds one `Store` per location with opening hours.
- Sitemap, RSS feed, and `robots.txt` out of the box.
- Responsive images through `astro:assets`, with WebP output and sizes set per layout.
- Self-hosted fonts (Archivo Black, DM Sans, and DM Mono from Fontsource, Latin only), so there are no third-party requests.
- One logo file. The header, the favicons, the Apple touch icon, and the reversed footer logo are all generated from it at build time.
- A full-screen frosted mobile menu built on the Popover API, with no JavaScript.
- Deli pages for home, menu, order ahead and catering, about, journal, visit, and 404.
- Dispensary pages for home, shop, deals, locations, learn, about, and 404.
- An age gate (21 and older, with an option to remember for 30 days) and a compliance footer with license number and state warning. Both are switches.

## Quick Start

```sh
npm create astro@latest -- --template heydoobie/astro-theme-corner-store
cd your-project
npm install
npm run dev
```

Node 22.23.4 or newer is required. The repo pins Node 24 in `.nvmrc`.

To work on the dispensary set, run it with the variant switched on.

```sh
SITE_VARIANT=dispensary npm run dev
```

## Configuration

Everything site-wide lives in `src/site.config.ts`.

| Setting | What it does |
| --- | --- |
| `variant` | `general` or `dispensary`. Set it with `SITE_VARIANT` at build time, or hard-code it. |
| `url` | Your site's address, used for canonical URLs, the sitemap, and Open Graph. `SITE_URL` overrides it. |
| `timeZone` | Your shop's time zone, such as `America/Chicago`. The hours strip uses it to say whether you're open right now. |
| `name`, `titleSuffix`, `description`, `tagline` | Your business name, the text after the bar in page titles, the default meta description, and the line under the logo in the footer. |
| `brand` | The ink and paper colors in your logo, and any mark colors to swap on dark grounds. They make the reversed logo in the footer. |
| `nav`, `cta` | The header links and the header button. |
| `pickup` | The link on the right of the hours strip. |
| `address`, `corner`, `geo`, `phone`, `email`, `hours`, `openingHours`, `priceRange` | Contact details shown on the site and used in structured data. `openingHours` also drives the hours strip. |
| `servesCuisine` | The kinds of food you serve, for the `Restaurant` schema. |
| `orderLink`, `cateringLink` | Where the Order Ahead and catering buttons go. Point them at your online ordering page and a form, or keep the phone and email. |
| `close` | The closing band above the footer on pages that don't set their own. |
| `switches.ageGate` | Shows the 21 and older gate on every page. On by default in the dispensary set. |
| `switches.complianceFooter` | Adds the license number, age note, and state warning to the footer. |
| `menu.embed` | Paste the embed snippet from Dutchie, Dispense, Treez, Sweed, or Jane. While it's empty, the shop page explains how to set it up. |
| `menu.categoryHref` | Where the category tiles link. `{category}` becomes `flower`, `pre-rolls`, and so on. |
| `compliance` | Your license number and the warning text your state requires. |
| `credit` | The small "Theme by Doobie" link in the footer. Set `credit: false` to hide it. |

`BASE_PATH` sets Astro's `base` if you host the site in a subfolder.

## Content

| File or folder | What's in it |
| --- | --- |
| `src/content/menu.json` | Menu sections, each with a note and a list of items, prices, and details. Add `"board": true` to the section that should sit on the dark deli board (the home page shows its first six items), and `"tag"` to any item to flag it. |
| `src/content/journal/` | Deli journal posts. |
| `src/content/learn/` | Dispensary articles. |
| `src/content/locations.json` | Shop locations with hours, in the order set by `order`. Each one gets its own `Store` schema. |
| `src/content/deals.json` | Daily and everyday deals, shown as receipt tickets. |
| `src/assets/images/` | Every photo. Swap in your own with the same file names, or point the content at new ones. The dispensary's category tiles use `cat-flower.webp`, `cat-pre-rolls.webp`, and so on. |
| `src/assets/brand/logo.svg` | The logo. Replace it with yours and keep the mark inside a group with `id="mark"`, and the favicons and the reversed footer logo follow. |

Pages for each content set live in `src/routes/general/` and `src/routes/dispensary/`. The variant you pick decides which set gets built.

## Deploying

Run `npm run build` and upload the `dist` folder to any static host, such as Cloudflare Pages, Netlify, Vercel, or GitHub Pages. Set `SITE_URL` to your domain so canonical links and the sitemap point to the right place.

## Credits

- Built by [Doobie](https://heydoobie.com/).
- Fonts are [Archivo Black](https://fontsource.org/fonts/archivo-black), [DM Sans](https://fontsource.org/fonts/dm-sans), and [DM Mono](https://fontsource.org/fonts/dm-mono), all under the SIL Open Font License.
- Icons are from [Phosphor](https://phosphoricons.com/), under the MIT License.
- Every photo was made for this theme and is released under [CC0](https://creativecommons.org/publicdomain/zero/1.0/), so you can use them anywhere without credit.
- The demo businesses, addresses, and phone numbers are made up.

## License

MIT. See [LICENSE](LICENSE).
