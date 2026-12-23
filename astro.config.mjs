import { defineConfig } from 'astro/config';

const origin = process.env.SITE_URL?.trim();
if (process.env.VERCEL_ENV === 'production' && !origin) {
  throw new Error('Set SITE_URL to the production HTTPS origin before building.');
}
const site = new URL(origin || 'http://localhost:4321');
if (origin && (site.protocol !== 'https:' || site.href !== site.origin + '/' ||
    /(^|\.)(example|localhost|invalid|test)$/.test(site.hostname))) {
  throw new Error('SITE_URL must be a public HTTPS origin without a path, credentials, query or fragment.');
}

export default defineConfig({
  site: site.origin,
  output: 'static',
});
