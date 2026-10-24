# Kalim's Catering website

Marketing site for a halal Pakistani/Indian caterer in Birmingham, UK. Its job is to give the
business a digital presence. It is not a web shop.

@AGENTS.md

## Business decisions (agreed with the owner, don't change without asking)

- **Mobile first.** Most visitors are on phones. Design at ~390px wide first, then scale up.
- **Occasions:** weddings, birthdays, funerals. **No corporate events.** The list may grow later.
  Funeral content needs a calm, practical tone and a one-tap phone call. Never use celebratory copy
  or imagery there.
- **Pages:** home, menu, and one page per occasion.
- **No "Contact us" pages or generic form flows.** Calls to action open a phone call or a
  pre-filled WhatsApp message.
- **Interactive menu:** an estimator that sends the order via WhatsApp. No cart, no payments, no
  accounts, no backend.
- **Media:** 5–10 photos at most, optimised through `astro:assets`. **No videos** (they belong on
  the Google Business Profile).
- **Language:** English only.
- **Branding:** use the client's existing logo, colours and type. Don't invent a new visual direction.

## Stack

- Astro (static output) + TypeScript (strict, plus `noUncheckedIndexedAccess`) + Tailwind CSS v4.
- Deployed to Cloudflare as static files from `dist/`. No SSR adapter unless a feature needs it.
- Styling lives in Tailwind classes on the element. Brand tokens (colours, fonts) go in the
  `@theme` block in `src/styles/global.css`. Don't add per-component CSS files or `<style>` blocks
  unless Tailwind can't express it.
- Content that changes (menu items, prices, occasions) lives in typed data files or content
  collections, not hard-coded in markup.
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

Run it for: new pages or layouts, the menu estimator, anything touching data files or prices,
config/dependency changes, and any refactor across files. A copy tweak or class change doesn't
need it.

For visual changes, also look at the result. Run `npm run build && npm run preview`, then
screenshot at mobile width (390×844) with `playwright-cli` and check it. Do the same at desktop
width when layout is involved. For the estimator, click through a real order and check that the
WhatsApp message text and the totals are correct.
