# BIMIT — Bhubaneswar Institute of Management and Information Technology

Modern Next.js + TypeScript + Three.js prototype website for **BIMIT** (`bimit.in`), configured for instant edge deployment on **Cloudflare Workers / Pages**.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy on Cloudflare

This app builds as a pure static export into `./out` (`output: "export"` in `next.config.ts`) and includes `wrangler.jsonc`, `.node-version` (`20`), and `public/_headers`.

### Option 1: Cloudflare Workers (Static Assets via Git or CLI)
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- Or deploy directly from terminal:
  ```bash
  npx wrangler login
  npm run deploy:cf
  ```

### Option 2: Cloudflare Pages (Git Integration)
- Connect `dummychannel/bimit-prototype` in **Cloudflare Dashboard → Workers & Pages → Pages → Connect to Git**.
- **Framework preset:** `Next.js (Static HTML Export)`
- **Build command:** `npm run build`
- **Build output directory:** `out`
