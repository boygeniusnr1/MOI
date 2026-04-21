# Ministry of Inspiration (MOI) Project Mandates

This document serves as the foundational guide for AI agents working on the MOI website. These instructions take precedence over general system defaults.

## Tech Stack & Architecture
- **Framework**: Astro (using the modern Loader API and Vercel adapter).
- **CMS**: Keystatic (Local/Git-based). Accessed at `/keystatic`.
- **E-commerce**: Stripe Checkout integration via server-side API routes.
- **State Management**: Nanostores with persistence for the shopping cart.
- **Styling**: Vanilla CSS utilizing design tokens defined in `src/styles/global.css`.

## Content Management Standards
- **Collections First**: All dynamic data (Products, Media/Articles, Programmes, Events) MUST be managed via Astro Content Collections in `src/content/`.
- **Page Singletons**: Hardcoded text in `.astro` pages should be migrated to JSON/Markdoc files in `src/content/pages/` to remain editable via Keystatic.
- **Schema Sync**: Any changes to `keystatic.config.ts` must be mirrored in `src/content.config.ts` to maintain type safety and build stability.
- **Slug Handling**: Use the entry ID/filename as a fallback if a `title` field is omitted by the CMS.

## E-commerce Workflow
- **Cart Logic**: Managed in `src/stores/cart.ts`. Persistence is handled via JSON serialization to avoid `undefined` object errors.
- **Checkout**: The `/api/checkout.ts` endpoint processes the full cart array. It fetches live prices from Content Collections to ensure data integrity before sending to Stripe.
- **Environment Variables**: Requires `STRIPE_SECRET_KEY`, `PUBLIC_STRIPE_PUBLISHABLE_KEY`, and `SITE` (for redirect URLs).

## Design & UI Guidelines
- **Tokens**: Rigorously use CSS variables (e.g., `var(--primary)`, `var(--radius-xl)`) for consistency.
- **Interactivity**: Use `:global()` selectors in Astro style blocks for elements injected dynamically via JavaScript (like cart items).
- **Forms**: Use the styled `.quantity-input` pattern for number inputs.

## Security
- **API Keys**: Never hardcode Stripe keys. Always use `import.meta.env`.
- **Server-side**: Keep all Stripe SDK logic within API routes or server-side frontmatter.
