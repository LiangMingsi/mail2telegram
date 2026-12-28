import { defineWranglerConfig } from 'wrangler/experimental-config';

// Build settings for `cf`, which bundles the Worker with Wrangler.
export default defineWranglerConfig({
    // The Mini App built by Vite; `pnpm run deploy` builds it before deploying.
    assetsDirectory: './packages/web/dist/client',
    // The Vite dev server proxies API routes to this port.
    dev: { port: 8787 },
    // The server is typed with @cloudflare/workers-types and its own Environment.
    types: { generate: false },
});
