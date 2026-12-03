# Nishtra Tech

The site uses Next.js App Router, React, TypeScript, and Tailwind CSS v4.

## Requirements

- Node.js 22 or newer
- pnpm 10.34.3

## Local development

```sh
pnpm install
pnpm dev
```

The site is available at `http://localhost:3000`.

## Structure

- `src/app/` contains the root layout and a dedicated `page.tsx` for every route.
- `src/components/` contains the shared site shell, visual sections, and interactive UI.
- `src/lib/` contains shared site data and styling tokens.
- `src/app/api/contact/route.ts` handles contact form submissions on the server.

## Contact form setup

Copy `.env.example` to `.env.local` and configure:

- `RESEND_API_KEY`: a Resend API key
- `RESEND_FROM_EMAIL`: a sender address verified with Resend
- `CONTACT_TO_EMAIL`: the inbox that receives enquiries
- `NEXT_PUBLIC_SITE_URL`: the canonical public site URL

Without the Resend settings the contact API returns an explicit unavailable response and the form directs visitors to email the studio. Enquiry details are sent to the configured inbox through Resend; they are not saved to browser storage.

## Production

```sh
pnpm typecheck
pnpm build
pnpm start
```

Deploy to a Node.js-compatible Next.js host. The contact form uses a server route and is not compatible with a static-only export.
