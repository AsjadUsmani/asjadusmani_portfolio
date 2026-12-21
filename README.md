# Asjad Usmani — Software Engineer

![Asjad Usmani, Software Engineer in Mumbai](public/social.jpg)

My personal portfolio, built with Next.js, React and TypeScript. The site exports to static HTML and serves its fonts, artwork and project illustrations locally. The project covers are original illustrations of the interfaces.

## Run locally

Use Node.js 24 and pnpm 11.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). No account, API key or database is needed.

## Verify a change

```sh
pnpm check
pnpm build
pnpm exec playwright install chromium
pnpm test
```

Playwright starts a development server for desktop and mobile checks. Set `TEST_URL` to exercise an existing preview instead. Tests cover keyboard access, navigation, theme persistence, contact controls, and responsive layout.

## Edit content

- Change project case studies, technologies, work history and profile links in `app/profile.ts`.
- Edit the introduction, education and section layout in `app/page.tsx`.
- Change colors, typography and breakpoints in `app/globals.css`. The first visit uses dark mode. A visitor’s theme selection stays in their browser.
- Replace the illustrations, social card or trefoil render in `public/`. The email link opens the visitor’s mail app. The copy button requires HTTPS or localhost.

## Host the site

Build with `pnpm build` and serve the contents of `out/` at the root of a domain. For canonical links and the social preview, set `SITE_URL` to the full HTTPS origin before building. On Vercel, the production deployment hostname is used when available.
