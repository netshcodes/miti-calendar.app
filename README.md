# Miti marketing site

Marketing site for Miti (https://miti-calendar.app), the Nepali calendar for iOS.
The app is a Vite, Vue 3, and TypeScript SPA with vue-router.
Styles are in `src/styles.css`.

## Requirements

- Node 24
- pnpm

## Run

```bash
pnpm install
pnpm dev
pnpm typecheck
pnpm build
pnpm preview
```

`pnpm build` typechecks, then writes `dist/`.

## Pages

- `/` is the landing page
- `/support` is the support contact page
- `/privacy` is the privacy notice
- `/privacy#choices` is the privacy choices section
- `/terms` is the terms of use
- unknown paths redirect to `/`

## Deploy

`dist/` is a SPA. `public/_redirects` rewrites unknown paths to `/index.html` with status 200, so `/privacy` and `/support` load on Cloudflare Pages. Existing files such as `/icon.png` are still served as files.

Cloudflare Pages project settings:

- Build command: `pnpm build`
- Build output directory: `dist`
- Node.js version comes from `.node-version` (`22.12.0`). Vite 8 refuses older Node.

`vercel.json` is unused on Cloudflare Pages.

## Assets

- `public/icon.png` is the favicon.
- `public/screens/home.png` is the calendar screen in the hero.

## App Store Connect

After the site is deployed on HTTPS, enter these URLs.

- Privacy Policy URL: `https://miti-calendar.app/privacy`
- Support URL: `https://miti-calendar.app/support`
- User Privacy Choices URL: `https://miti-calendar.app/privacy#choices`

`support@miti-calendar.app` must be a live inbox.
The iOS app must open the same privacy notice and offer Settings, then Delete Account.
