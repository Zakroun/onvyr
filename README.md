# ONVYR — Premium Audio | P02 / 2027
Fictional wireless headphone concept by Zakaryae Rouane. V1.0 is a static Astro site with TypeScript, native CSS and locally hosted fonts.

Use Node 24 LTS and run `npm ci`, then `npm run dev`. Run `npm run check`, `npm run build` and `npm test` for verification. Tests use installed Chrome. Use `npm run preview` to inspect the build.

For Vercel, choose Astro, use `npm run build` and publish `dist/`. Set `SITE_URL` to the final public HTTPS origin in the build environment. Rebuild after domain changes. Canonical, sitemap and Open Graph URLs use that origin. Local builds default to localhost. Vercel production builds require the variable.

Preserve the original briefs in `docs/`, approved brand and UI references and the four Gemini photographs in `references/assets/`. Use trusted local assets only. Keep local captures and reports under the ignored `qa/` directory.
