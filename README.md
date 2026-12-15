# Bookd

Chicago's live performer network: artists and venues find each other, post openings, and book gigs.

This web app is a port of the Bookd Figma Make prototype to **React + Vite + Tailwind CSS v4**.

## Getting started

Needs Node.js 18.18 or newer (tested on Node 20.12). Works on older macOS versions too.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and production build into dist/
npm run lint     # type-check
```

In dev mode the sign-up screen shows **Dev preview** shortcuts that jump straight into the individual or venue workspace without creating an account. They are hidden in production builds.

## What's here

- `src/components/BookdApp.tsx`: the whole app (sign up / sign in, passkey verification, Discover, My gigs, Messages, Network, Community, Profile, public venue page, and the venue workspace with event builder, drafts, announcements and messages).
- `src/index.css`: design tokens and component styles carried over from the prototype.
- `src/lib/auth.ts`: account and session handling.

## Not production-ready yet

The Figma prototype ran on a Next.js + Payload CMS server. This app has **no backend yet**:

- Accounts and sessions are kept in the browser's `localStorage` (`src/lib/auth.ts`). Passwords are salted and hashed, but this is a stand-in, not real auth.
- Passkey verification shows the real device prompt (Face ID, Touch ID, Android biometrics) but the credential is not checked by a server.
- Venues, performers, gigs, messages and posts are sample data in `BookdApp.tsx`.
- Performer and venue photos load from Unsplash.

Swapping `authApi` for real API calls is the main step toward a live product.
