## Tesco Shopping Experience Proxy (`tesco-proxy`)

This project is a minimal Next.js API proxy used by the Figma Tiles plugin to talk to the Tesco Shopping Experience GraphQL API securely.

- **Tech stack**: Next.js App Router, TypeScript
- **Hosted on**: Vercel
- **Main endpoint**: `/api/tesco` → forwards POST GraphQL requests to Tesco

---

## Architecture

- Incoming requests from the Figma plugin are sent to:
  - `https://<your-vercel-project>.vercel.app/api/tesco`
- The proxy:
  - Accepts `POST` with a standard GraphQL body: `{ "query": "...", "variables": { ... } }`
  - Forwards the request to `https://xapi.tesco.com/`
  - Adds required Tesco headers (e.g. `X-Apikey`, `Region`, `Referer`, `User-Agent`)
  - Returns Tesco’s JSON response unchanged
  - Adds permissive CORS headers so it can be called from the Figma plugin UI

Core implementation lives in `src/app/api/tesco/route.ts`.

---

## Local development

```bash
cd tesco-proxy
npm install
npm run dev
```

The dev server runs on `http://localhost:3000`.

Test the proxy locally with a simple `curl`:

```bash
curl -X POST http://localhost:3000/api/tesco \
  -H "Content-Type: application/json" \
  -d '{"query":"query Ping { __typename }","variables":{}}'
```

> Note: In local development the Tesco API key and other headers are hard‑coded in `route.ts`. In production this runs only on the server (never in the Figma plugin).

---

## Deployment (Vercel)

This project is intended to be deployed on Vercel.

Common commands:

```bash
# Preview deployment
npx vercel

# Production deployment
npx vercel --prod
```

Once deployed, the production URL will look like:

- App: `https://<your-vercel-project>.vercel.app`
- Proxy endpoint: `https://<your-vercel-project>.vercel.app/api/tesco`

Use that `/api/tesco` URL in the Figma plugin’s `code.js` as `API_URL`.

---

## Error handling & logging

- All errors are caught and returned as JSON with HTTP 500 and a generic error message.
- Detailed error information is logged to the server logs (`console.error`) and visible in Vercel’s logs.
- CORS is handled globally for the route via `Access-Control-Allow-*` headers.

---

## Notes

- API keys and Tesco headers are kept **server-side only** in this proxy.
- The Figma plugin should only send:
  - GraphQL `query`
  - `variables`
- If the Tesco API schema changes, update the forwarding logic and relevant TypeScript types in `types/tesco.ts` (if used).

