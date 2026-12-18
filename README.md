# Paw 360

**Your Pet. Their Identity.** A phone-first pet ID (dogs and cats), care log and lost-pet return system for 3D-printed NFC tags.

- `public/` is the app: `index.html`, `app.js`, `app.css`, the service worker `sw.js` (phone alerts), the web app manifest and icons, plus security headers in `public/_headers`.
- `src/worker.js` is the Cloudflare Worker. It serves `/api/*` and keeps all data in one SQLite-backed Durable Object, which works on the Workers Free plan.
- `src/api.js` is the API: accounts, households, dogs, tags, care logs, invites, lost / recovery mode and finder returns.
- `src/push.js` sends phone alerts with Web Push (VAPID + aes128gcm), using WebCrypto only. The key pair is created on first use and kept in the Durable Object.
- Tags hold links like `https://<your-site>/t/<code>`. Unknown paths fall back to the app, so `/t/...`, `/join/...` and `/pet/...` need no extra routing.

## How it works

1. **Setup** (`/setup`, or scan a new tag): create a profile (owner or caretaker account), program the tag (Web NFC on Android, or the NFC Tools app / a pre-programmed tag on iPhone), then add contact, chip, health and care details.
2. **Scanning a tag** shows the dog's basic info, owner contact, chip ID, health notes and last meal / meds, with **Initiate return**.
3. **Lost mode**: the scan page opens with a missing-dog warning, asks the phone for its location, logs it and alerts the owner. **I have this dog** switches the dog to **recovery mode**; the finder then logs in and shares their Paw 360 account, or continues as a guest.
4. **Owners and caretakers** see a swipeable page with **Owner | Caretaker** tabs. Caretakers join by invite link.
5. **Selling tags** (`/maker`, linked from Account): program blank tags with random unique links in one tap on Android Chrome, or make links for NFC Tools on iPhone. The list shows which tags customers have activated, and prints a QR backup sheet.

## Put it on Cloudflare

1. In the Cloudflare dashboard, open **Workers & Pages**, select **Create application**, then **Get started** next to **Import a repository**.
2. Pick this repository and select **Save and Deploy**. Keep the Worker name `pawport`, since it must match `wrangler.jsonc`. The app was renamed to Paw 360, but the Worker name, the `PawportStore` Durable Object and the tag links stay as they are, so existing tags and data keep working.

Every push to the main branch deploys automatically.

## Run it locally

```
npm install
npm run dev
```

## Security notes

- Passwords are hashed with PBKDF2-SHA256 (100,000 rounds, per-user salt). Sessions are random tokens; only their SHA-256 hashes are stored. Changing a password signs out other phones.
- Sign-up, log-in, scans and returns are rate-limited per IP or per email.
- `/api/public/tag/<code>` returns only what the dog's "What finders see" switches allow. The finder's contact details go only to the dog's owners.
- Location is asked for only in lost mode and when someone starts a return.
- Password reset by email isn't built yet: it needs an email service and your own domain.
