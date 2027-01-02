# AIM SHIPPING CONTAINERS PRO

Next.js (App Router) storefront for shipping containers, container homes, transportable buildings, loading ramps, and forklift attachments across Australia.

## Stack

- **Framework:** Next.js 16 (App Router, React 19, TypeScript)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`)
- **API Route:** `/api/trustpilot/reviews` (optional server-side Trustpilot reviews integration)
- **Maps:** Google Maps Embed API (`Maps Embed API v1`) with a keyless fallback
- **SEO:** Dynamic App Router `metadata`, generated `robots.txt` and split sitemaps, and Schema.org JSON-LD

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a local environment file from `.env.example`:
   ```bash
   cp .env.example .env.local
   ```

3. Start the development server:
   ```bash
   npm run dev:next
   ```
   Open [http://localhost:3000](http://localhost:3000).

   *(Note: `npm run dev` starts the custom `server.ts` wrapper used in hosted preview environments on port 3000.)*

## Scripts

- `npm run dev:next` — Start the standard Next.js development server
- `npm run dev` — Start the Next.js app via `server.ts` on port 3000
- `npm run build` — Build the production Next.js bundle
- `npm run start` — Start the built production Next.js server (`next start`)
- `npm run lint` — Run TypeScript type checking (`tsc --noEmit`)
- `npm run clean` — Remove the `.next` build directory

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | Optional | Google Maps browser key for Embed API v1 maps and in-map driving routes |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | Yes, for forms | Mail server used by `/api/contact` |
| `CONTACT_TO` | Optional | Inbox for enquiries (defaults to `SMTP_USER`) |
| `TRUSTPILOT_API_KEY` | Optional | Server-side Trustpilot API key |
| `TRUSTPILOT_BUSINESS_UNIT_ID` | Optional | Server-side Trustpilot business unit ID |
| `TRUSTPILOT_PROFILE_URL` | Optional | Public Trustpilot profile URL |

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in Vercel (`vercel.json` is preconfigured with `"framework": "nextjs"`).
3. Add any optional environment variables from `.env.example` in **Project Settings → Environment Variables**.
4. Deploy.

## Checks

```
npm run build
npm run crosscheck
```

`build` regenerates robots.txt, sitemaps, llms.txt, `.well-known` files and `vercel.json` from `src/config/site.js`. `crosscheck` starts the built site locally and tests every page.
