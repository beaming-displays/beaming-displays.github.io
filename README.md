# Beaming Displays

Use Node.js 22.22.2+ in the 22.x series, 24.15.0+ in the 24.x series, or Node.js 26+.

```sh
npm ci
npm start       # http://localhost:3000
npm test        # Vitest and the landing-page smoke test
npm run build   # Type check and write a production build to build/
```

The site is hosted from `docs/` on GitHub Pages. The production build uses
relative asset URLs. To publish, review and replace the generated contents
of `docs/` with `build/`. The existing `npm run deploy` command commits and
pushes directly to `main`; don't use it to validate a build.
