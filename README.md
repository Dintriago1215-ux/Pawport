# PAWPORT

**Your Pet. Their Identity.** A phone-first pet ID and care log for 3D-printed NFC pet tags.

- `public/` is the whole app (HTML/CSS/JS), plus security headers in `public/_headers`.
- `src/worker.js` is the Cloudflare Worker. It serves `/api/*` and keeps all data in one SQLite-backed Durable Object, which works on the Workers Free plan with nothing extra to set up.
- `src/api.js` is the API: households, pets, tags, logs, sitter links, lost mode and public finder pages.
- Tags hold links like `https://<your-site>/t/<code>`. Unknown paths fall back to the app, so `/t/...` needs no extra routing.

## Put it on Cloudflare

1. In the Cloudflare dashboard, open **Workers & Pages**, select **Create application**, then **Get started** next to **Import a repository**.
2. Pick this repository and select **Save and Deploy**. Keep the Worker name `pawport`, since it must match `wrangler.jsonc`.
3. Open `https://pawport.<your-subdomain>.workers.dev`, create your PAWPORT, and save your owner link from **Setup**.

Every push to the main branch deploys automatically.

## Run it locally

```
npm install
npm run dev
```

## How access works

- There are no passwords. Creating a PAWPORT returns a private owner link (`/#key=…`), and owners can create co-owner or sitter links in Setup and remove them.
- Only SHA-256 hashes of keys are stored. Sitters can log and start or end walks; only owners change profiles, tags, lost mode and settings.
- `/api/public/tag/<code>` returns only what the pet's "What finders see" switches allow. Strangers can record a tap and send a found report, both rate-limited.
