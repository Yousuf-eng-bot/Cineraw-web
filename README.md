# CineRaw — download site

The official download and public-test landing page for **CineRaw**, a pro-style
RAW camera app for Android (source: https://github.com/black-glass-dev/CineRaw).

Built with Next.js (App Router) + TypeScript + Framer Motion. No design system
or template — the theme, layout and every animation here were built for this
app specifically, using its own brand kit and in-app resources as the source
of truth (colours, UI copy, Camera2 control keys, toolchain versions).

## What it does

- Always links to CineRaw's **latest GitHub Release** APK for direct download.
- `scripts/sync-release.mjs` runs before `dev`/`build`: it reads
  `black-glass-dev/CineRaw`'s releases via the GitHub API, and — when the
  network allows it — mirrors the APK into `public/apk/` and computes its
  SHA-256 so the download can be served same-origin with a verifiable
  checksum. If mirroring isn't possible in a given environment, the button
  falls back to linking straight to the GitHub asset. Either way the page
  never breaks: `src/data/release-seed.json` is the committed fallback if
  GitHub is unreachable at build time.
- Logs downloads and collects on-device test feedback in Supabase
  (`NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`, see
  `.env.example`). Both tables are insert-only for anonymous visitors via
  row-level security — see the `init_cineraw_downloads_and_feedback`
  migration applied to the project.

## Adding real screenshots

Drop image files (`.jpg`, `.jpeg`, `.png`, `.webp`) into `public/screens/`.
`src/components/Screenshots.tsx` picks them up automatically on the next
build and replaces the interface-recreation placeholder gallery.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
```

`npm run build` / `npm run dev` both run the release-sync script first via
the `prebuild` / `predev` npm hooks.
