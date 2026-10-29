# Kalim Catering website

Marketing site for a halal Pakistani caterer in Birmingham, UK. Its job is to give the
business a digital presence. It is not a web shop.

@AGENTS.md

## Business decisions (agreed with the owner, don't change without asking)

- **Mobile first.** Most visitors are on phones. Design at ~390px wide first, then scale up.
- **Positioning: "any function".** Don't lead with specific event types. Copy should say the
  business caters any kind of function, from small family gatherings to weddings of thousands.
  **No corporate events.** Never state minimum or maximum guest numbers, and never make the
  business look small.
- **Pages:** home, menu and about us (`/about`, Kalim Hussain's story, no company paperwork).
  The Companies House details (legal name, number, England and Wales, registered office) sit in
  one footer line and the business schema, from `company` in the business data file. Don't add the
  incorporation date: it would make a 20-year trade look newer. Page links live in `src/data/nav.ts`
  (mobile menu and footer). Keep it lean; the client is non-technical and can't maintain content.
- **Brand name is "Kalim Catering"** (no apostrophe-s). The site's tagline is **"There for Every
  Occasion"** (hero headline and footer). Don't use the old shop-sign slogan "Feast Without Limits".
- **No "Contact us" pages or generic form flows.** Primary action: WhatsApp (Kalim's mobile,
  07476 871781). Secondary: the yellow "See menu" button (owner wants people to see the menu
  before calling). Calls go to the shop landline (0121 327 1763): a floating button on phones and
  tablets, and in the header on desktop. The desktop header is only the logo and that button.
- **Menu = the client's own menu images.** No calculator, no quotes, no per-dish prices.
  Updating the menu means swapping an image file. Source is the two wall boards (takeout +
  catering) only. After the menu, show a "ready to order" prompt. Below that, the menu page lists
  the dish names and the three catering package prices as text, mainly for search engines
  (`src/data/menu.ts`); keep it in step with the boards. Tandoori roast and seekh kebab are
  confirmed by the client but not on the boards, so they appear in that list only.
- **Social:** link TikTok (their largest audience) and their other platforms. Don't hard-code
  follower counts that go stale.
- **Media:** 5–10 photos at most, optimised through `astro:assets`. **No self-hosted video.**
  Exception: four TikTok videos under the hero (`src/data/tiktok.ts`). They show stills only and
  load TikTok's player on tap, playing uncropped at 9:16. No privacy note (owner's decision).
- **Language:** English only, business casual tone. Describe the food as Pakistani, **never "Indian"**.
- **Branding:** dark theme only. Brand red `#F60002`, white, and the yellow from their menu
  boards as the accent. Fonts (owner's choice): Raleway for headings, Montserrat at weight 450 for
  body. The logo is the red rounded square with a white "KC" (the client's choice, replacing the
  red-and-yellow monogram), `src/assets/brand/logo-final.png` (original:
  `asset/logo/kc-red-square.png`), used only through `src/components/Logo.astro`: header on every
  screen size, the mobile menu and the footer. The favicons in `public/` are made from the same file.

## Design principles

- **Premium, never bland.** Small, purposeful motion: text fades in on load, sections reveal on
  scroll, buttons and cards respond to touch/hover.
- **Highlighted words:** one or two key words per line in brand red (e.g. "halal", "any")
  via `src/components/Highlight.astro`. Gold on the red block. Never more than one per line.
- **Rounded corners: 12px** on cards, images and buttons. Keep it consistent.
- Motion is built in-house (CSS transitions + a small `IntersectionObserver` script), no animation
  library unless something genuinely needs one.
- Motion must never hide content: if JavaScript fails, everything is visible. Respect
  `prefers-reduced-motion` by turning animations off.

## Stack

- Astro (static output) + TypeScript (strict, plus `noUncheckedIndexedAccess`) + Tailwind CSS v4.
- Deployed to Cloudflare Workers as static assets from `dist/` (`wrangler.jsonc`, no Worker code,
  no SSR adapter unless a feature needs it). Build command `npm run verify`. `public/_headers` sets
  caching and security headers; `public/_redirects` sends `/review` to the Google review box
  (linked in the footer, used in WhatsApp follow-ups); unknown URLs get `src/pages/404.astro`.
  Pages build as `menu.html` with no trailing slash, so links stay `/menu` and `/about`.
- The domain is `kalimcatering.uk` (no `www`), set as `site` in `astro.config.mjs`. The sitemap,
  `robots.txt`, canonical URLs and the business schema (`BusinessSchema.astro`) all read it. The
  link preview image is `public/og-image-light.jpg` (1200×630, original in `asset/social/`);
  WhatsApp caches it by URL, so a new image needs a new file name.
- Styling lives in Tailwind classes on the element. Brand tokens (colours, fonts) go in the
  `@theme` block in `src/styles/global.css`. Don't add per-component CSS files or `<style>` blocks
  unless Tailwind can't express it.
- `asset/` holds the untouched source files (client originals, hero, menu, logo, signature,
  social, thumbnails), one folder each. The site never imports from it: cleaned, cropped copies live in
  `src/assets/`, where Astro compresses them. `old-logos/` keeps the retired red-and-yellow logo
  and its previews for reference; nothing uses them.
- Business details (phone, socials, address, hours) live in one typed data file, not hard-coded
  in markup.
- Don't add a UI framework (React, Vue, etc.) or a new dependency without asking. Interactive bits
  use a small `<script>` in the Astro component.

## Commands

| Command                      | What it does                                                       |
| ---------------------------- | ------------------------------------------------------------------ |
| `npm run dev`                | Local dev server                                                   |
| `npm run verify`             | **The quality gate.** Format check → lint → type check → build     |
| `npm run lint:fix`           | Auto-fix lint issues                                               |
| `npm run format`             | Auto-format everything (Prettier, sorts Tailwind classes)          |
| `npm run check`              | `astro check`, TypeScript errors in `.astro` and `.ts` files       |
| `npm run build`              | Production build to `dist/`                                        |
| `npm run preview:cloudflare` | Serve `dist/` on Cloudflare's local runtime (build first)          |
| `npm run deploy`             | Deploy `dist/` with Wrangler (needs the client's Cloudflare login) |

## Verification policy

Saying "done" is not evidence. Before reporting **substantial or fragile** work as finished,
run `npm run verify` and show that it passed. Fix failures; never weaken a lint rule, add
`eslint-disable`, `@ts-ignore`, or `any` just to get it green. If a rule is genuinely wrong for a
case, say so and ask.

Run it for: new pages or layouts, the menu viewer, anything touching the business data file,
config/dependency changes, and any refactor across files. A copy tweak or class change doesn't
need it.

For visual changes, also look at the result. The owner watches the dev server on port 3000
(`npx astro dev --background --host --port 3000`; it does not survive between sessions), so
screenshot at mobile width (390×844) with `playwright-cli` and check it. Do the same at desktop
width when layout is involved. Check that every call/social link points to the right number or
profile, and that menu images stay legible on a phone.
