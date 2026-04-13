# Data Size Converter

A small server-rendered tool that converts a numeric data-size input across Bytes, Kilobytes, Megabytes, Gigabytes, Terabytes, and Petabytes.

This repo is structured to make the tool easy to maintain while testing deployment on both Cloudflare Workers and Vercel.

## Structure

```text
.
├── api/
│   └── index.js              # Vercel serverless entry
├── cloudflare/
│   ├── worker.js             # Cloudflare Worker entry
│   └── wrangler.toml         # Cloudflare config
├── src/
│   └── shared/
│       ├── app.js            # HTML rendering + request handling
│       ├── constants.js      # Units and aliases
│       ├── escape.js         # HTML and JS escaping helpers
│       └── format.js         # Number formatting helpers
├── .gitignore
├── package.json
├── README.md
└── vercel.json
```

## Why this structure

- Shared app logic lives in one place
- Cloudflare and Vercel each get a thin platform-specific wrapper
- UI, formatting, and conversion logic can be updated once and reused
- Easy to add more tools later using the same pattern

## Local development

Install dependencies:

```bash
npm install
```

Run Cloudflare locally:

```bash
npm run dev:cloudflare
```

Run Vercel locally:

```bash
npm run dev:vercel
```

## Deploy to Cloudflare Workers

1. Install Wrangler if needed via `npm install`
2. Update the Worker name in `cloudflare/wrangler.toml`
3. Deploy:

```bash
npm run deploy:cloudflare
```

## Deploy to Vercel

1. Install the Vercel CLI if needed
2. From the repo root, deploy:

```bash
npm run deploy:vercel
```

## Notes

- The app is intentionally server-rendered to keep deployment simple
- The input, layout, formatting, and copy-button behavior are shared across platforms
- Scientific notation is kept compact for extreme values
- Whole numbers render with no decimal places
