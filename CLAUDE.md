# AIM Shipping Containers Pro

Next.js store on Vercel. Read `docs/PROJECT.md` before changing content. `docs/` is kept out of Git because the repository is public.

## Rules

- **Reviews are locked.** Do not edit `src/data/reviews.ts`, `src/components/ReviewsView.tsx` or `src/components/TrustpilotReviewsSection.tsx`. Never invent reviews or ratings.
- Only state business facts recorded in `docs/PROJECT.md`.
- Domain, locale and brand facts live in `src/config/site.js`. Titles and descriptions live in `src/config/pages.ts` and `src/config/landing.ts`.
- Never hand-edit `public/robots.txt`, `public/llms.txt`, `public/auth.md`, `public/sitemap*`, `public/.well-known`, `public/js/webmcp.js` or `vercel.json`. Edit `scripts/gen-agent-files.mjs` and run `npm run gen`.
- www is the canonical host. Never add a www to apex redirect: it loops.
- Use `RouteLink` for internal navigation and `EmailText` for the sales address.
- Update `SITE.updated` when content changes.

## Commands

- `npm run build`: regenerate static files and build
- `npm run crosscheck`: test the built site, run it before every deploy
