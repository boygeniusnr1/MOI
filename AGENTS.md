# MOI Repository Instructions

## Project

- Astro 7 SSR website using the Vercel adapter, React islands, Keystatic CMS, Nanostores, and Stripe.
- Node 24 is required (`package.json`).
- CMS admin is at `/keystatic`.
- Dynamic Products, Media, Programmes, Events, and editable page copy belong in `src/content/`.
- Page schemas live in `src/content.config.ts`; CMS field definitions live in `keystatic.config.ts`. Keep both in sync.

## Commands

- `npm install` - install dependencies.
- `npm run dev` - local development server.
- `npm test` - run Node test files in `tests/`.
- `npm run build` - production build and Astro type/content validation.
- `npm run preview` - preview the built server output.

Run the smallest relevant test first, then `npm run build` for content, layout, API, or type-sensitive changes.

## Source Layout

- `src/pages/` - routes and server API endpoints.
- `src/pages/api/` - Stripe and newsletter server endpoints.
- `src/components/` - shared Astro components.
- `src/layouts/` - page layouts.
- `src/stores/cart.ts` - persistent Nanostores cart state.
- `src/lib/` - reusable application logic.
- `src/styles/global.css` - shared design tokens and base styles.
- `src/content/` - CMS-managed content.
- `src/content/pages/` - page singleton JSON and Markdoc content.
- `public/` - static assets; feature images may also use `src/assets/`.
- `tests/` - Node tests for rendered behavior and content contracts.

## Content and CMS

- Use Astro Content Collections and Keystatic for dynamic data. Do not reintroduce hardcoded page data for CMS-managed content.
- Use the entry ID or filename as the slug fallback when a title is omitted.
- When changing Keystatic fields or collections, update `src/content.config.ts` schemas in the same change.
- Preserve existing JSON/Markdoc formats and keep collection IDs, slugs, and product IDs stable unless explicitly changing the data contract.
- Product `id` values must match Stripe price/product data. Verify product and checkout assumptions after editing product JSON.

## Styling

- Reuse tokens from `src/styles/global.css`; prefer `var(--primary)`, `var(--surface)`, spacing/radius/typography variables, and existing component classes.
- Dark theme is handled by `[data-theme='dark']` overrides. Update paired light/dark tokens when a visual change affects both themes.
- Prefer tonal surface layering and spacing over borders and heavy shadows.
- Use `:global()` for CSS selectors that target elements injected dynamically, especially cart markup.
- Keep responsive behavior and keyboard/focus states intact.
- Use the existing `.quantity-input` pattern for quantity fields.
- Avoid 100% opaque borders or excessive card/box shadow treatment.

## Astro and TypeScript

- Follow existing `.astro` frontmatter and component patterns.
- Keep server-only Stripe and secret handling in API routes or server frontmatter.
- Never expose or hardcode secrets. Read them with `import.meta.env`.
- Required environment variables include `STRIPE_SECRET_KEY`, `PUBLIC_STRIPE_PUBLISHABLE_KEY`, and `SITE`.
- Preserve `output: 'server'` and Vercel adapter behavior unless the task explicitly changes deployment architecture.
- Use type-safe Zod/Astro content schemas and existing Nanostores patterns.

## Cart and Checkout

- Cart state and persistence live in `src/stores/cart.ts`. Preserve JSON serialization and guard against undefined cart objects.
- `/api/checkout.ts` expects to validate the complete cart against live Astro product collection prices before Stripe Checkout.
- Keep checkout and webhook amounts derived server-side; never trust client-only prices or totals.
- Shipping exemptions and shipping behavior must remain consistent in checkout data.

## Validation and Delivery

- Use `npm test` and `npm run build` for final verification when feasible.
- Inspect `git diff` before finishing and do not modify unrelated files.
- Do not commit or push unless the user explicitly requests it.
- Do not change generated output or lockfiles unless the change requires it.
