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
- **Pages:** home and menu. Keep it lean; the client is non-technical and can't maintain content.
- **Brand name is "Kalim Catering"** (no apostrophe-s). The site's tagline is **"There for Every
  Occasion"** (hero headline and footer). Don't use the old shop-sign slogan "Feast Without Limits".
- **No "Contact us" pages or generic form flows.** Primary action: WhatsApp (Kalim's mobile,
  07476 871781). Secondary: view the menu. A floating call button dials the shop landline
  (0121 327 1763) and stays on screen on mobile.
- **Menu = the client's own menu images**, not per-item data. No calculator, no quotes, no prices
  in code. Updating the menu means swapping an image file. After the menu, show a "ready to order"
  prompt. Source is the two wall boards (takeout + catering) only.
- **Social:** link TikTok (their largest audience) and their other platforms. Don't hard-code
  follower counts that go stale.
- **Media:** 5–10 photos at most, optimised through `astro:assets`. **No self-hosted video.**
  Exception: four TikTok videos under the hero (`src/data/tiktok.ts`). They show stills only and
  load TikTok's player on tap, playing uncropped at 9:16. No privacy note (owner's decision).
- **Language:** English only, business casual tone. Describe the food as Pakistani, **never "Indian"**.
- **Branding:** use the client's existing logo, colours and type. Don't invent a new visual direction.
  Brand red `#F60002`, white, and the yellow from their menu boards as the accent. The logo is the red-and-yellow
  "KC" monogram, `src/assets/brand/logo-final.png` (original: `asset/logo/kc-monogram.png`), used only through
  `src/components/Logo.astro`: header on every screen size and the mobile menu.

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
- Deployed to Cloudflare as static files from `dist/`. No SSR adapter unless a feature needs it.
- Styling lives in Tailwind classes on the element. Brand tokens (colours, fonts) go in the
  `@theme` block in `src/styles/global.css`. Don't add per-component CSS files or `<style>` blocks
  unless Tailwind can't express it.
- `asset/` holds the untouched source files (client originals, hero, menu, logo, signature,
  thumbnails), one folder each. The site never imports from it: cleaned, cropped copies live in
  `src/assets/`, where Astro compresses them.
- Business details (phone, socials, address, hours) live in one typed data file, not hard-coded
  in markup.
- Don't add a UI framework (React, Vue, etc.) or a new dependency without asking. Interactive bits
  use a small `<script>` in the Astro component.

## Commands

| Command            | What it does                                                   |
| ------------------ | -------------------------------------------------------------- |
| `npm run dev`      | Local dev server                                               |
| `npm run verify`   | **The quality gate.** Format check → lint → type check → build |
| `npm run lint:fix` | Auto-fix lint issues                                           |
| `npm run format`   | Auto-format everything (Prettier, sorts Tailwind classes)      |
| `npm run check`    | `astro check`, TypeScript errors in `.astro` and `.ts` files   |
| `npm run build`    | Production build to `dist/`                                    |

## Verification policy

Saying "done" is not evidence. Before reporting **substantial or fragile** work as finished,
run `npm run verify` and show that it passed. Fix failures; never weaken a lint rule, add
`eslint-disable`, `@ts-ignore`, or `any` just to get it green. If a rule is genuinely wrong for a
case, say so and ask.

Run it for: new pages or layouts, the menu viewer, anything touching the business data file,
config/dependency changes, and any refactor across files. A copy tweak or class change doesn't
need it.

For visual changes, also look at the result. Run `npm run build && npm run preview`, then
screenshot at mobile width (390×844) with `playwright-cli` and check it. Do the same at desktop
width when layout is involved. Check that every call/social link points to the right number or
profile, and that menu images stay legible on a phone.
