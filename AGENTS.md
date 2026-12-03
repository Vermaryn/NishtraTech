# Nishtra Tech

This project uses Next.js App Router, React, TypeScript, and Tailwind CSS v4.

## Development

- Run `pnpm dev`; Next.js uses `PORT` when set and otherwise listens on port 3000.
- Run `pnpm build` to create the production build and `pnpm start` to serve it.
- The project requires Node.js 22+ and pnpm 10.34.3.

## Project structure

- `src/app/layout.tsx` - Root layout, fonts, and site metadata
- `src/app/page.tsx` - Home page
- `src/app/work/page.tsx` and `src/app/work/[slug]/page.tsx` - Portfolio and case studies
- `src/app/{about,services,contact,privacy,terms}/page.tsx` - Individual route pages
- `src/app/api/contact/route.ts` - Server-side Resend contact endpoint
- `src/app/robots.ts` - Search-engine crawler policy
- `src/components/` - Shared layout, sections, and interactive components
- `src/lib/site-data.ts` - Portfolio, service, and process content
- `src/index.css` - Tailwind CSS v4 theme and design tokens
- `postcss.config.mjs` - Tailwind CSS PostCSS integration
- `package.json` - Next.js scripts and project dependencies

## Styling

Tailwind CSS v4 is imported by `src/app/globals.css`, which loads `src/index.css`.
Global theme tokens and base styling belong in `src/index.css`. Fonts are loaded
and self-hosted through `next/font` in `src/app/layout.tsx`.

## Contact form and deployment

Copy `.env.example` to `.env.local` and configure the Resend API key, verified
sender, and destination inbox before enabling enquiry delivery. The contact API
requires a Node.js-compatible Next.js host; static-only hosting is not supported.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
