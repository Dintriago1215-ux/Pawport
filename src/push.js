// Web Push for PAWPORT: VAPID (RFC 8292) signing and aes128gcm payload encryption (RFC 8291),
// using only WebCrypto so it runs inside a Worker / Durable Object with no extra packages.
const enc = new TextEncoder();
const b64u = (buf) => Buffer.from(buf instanceof ArrayBuffer ? new Uint8Array(buf) : buf).toString("base64url");
export const unb64u = (s) => new Uint8Array(Buffer.from(String(s), "base64url"));
const cat = (...parts) => {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let i = 0;
  for (const p of parts) { out.set(p, i); i += p.length; }
  return out;
};
async function hmac(key, data) {
  const k = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, data));
}

/* One VAPID key pair per deployment, created on first use and kept in the store. */
export async function vapidKeys(S) {
  const have = await S.get("vapid");
  if (have) return have;
  const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  const v = {
    pub: b64u(await crypto.subtle.exportKey("raw", kp.publicKey)),
    priv: await crypto.subtle.exportKey("jwk", kp.privateKey),
  };
  const r = await S.setJSON("vapid", v, { onlyIfNew: true });
  return r && r.modified === false ? S.get("vapid") : v;
}

export async function vapidHeader(v, endpoint, subject) {
  const head = b64u(enc.encode(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const claims = b64u(enc.encode(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: subject })));
  const key = await crypto.subtle.importKey("jwk", { ...v.priv, key_ops: ["sign"] }, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, enc.encode(`${head}.${claims}`));
  return `vapid t=${head}.${claims}.${b64u(sig)}, k=${v.pub}`;
}

/* RFC 8291: encrypt one record for the browser's p256dh key and auth secret. */
export async function encryptPayload(text, p256dh, auth) {
  const ua = unb64u(p256dh);
  const secret = unb64u(auth);
  const eph = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const asPub = new Uint8Array(await crypto.subtle.exportKey("raw", eph.publicKey));
  const uaKey = await crypto.subtle.importKey("raw", ua, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, eph.privateKey, 256));
  const prkKey = await hmac(secret, shared);
  const ikm = await hmac(prkKey, cat(enc.encode("WebPush: info\0"), ua, asPub, new Uint8Array([1])));
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const prk = await hmac(salt, ikm);
  const cek = (await hmac(prk, cat(enc.encode("Content-Encoding: aes128gcm\0"), new Uint8Array([1])))).slice(0, 16);
  const nonce = (await hmac(prk, cat(enc.encode("Content-Encoding: nonce\0"), new Uint8Array([1])))).slice(0, 12);
  const key = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, key, cat(enc.encode(text), new Uint8Array([2]))));
  const head = new Uint8Array(21);
  head.set(salt, 0);
  new DataView(head.buffer).setUint32(16, 4096);
  head[20] = asPub.length;
  return cat(head, asPub, ct);
}

/* Only real browser push services are accepted, so the Worker can't be used to POST anywhere else. */
const PUSH_HOSTS = [/^fcm\.googleapis\.com$/, /^android\.googleapis\.com$/, /(^|\.)push\.services\.mozilla\.com$/, /(^|\.)push\.apple\.com$/, /(^|\.)notify\.windows\.com$/];
export function validSubscription(sub) {
  try {
    const u = new URL(sub.endpoint);
    if (u.protocol !== "https:" || !PUSH_HOSTS.some((re) => re.test(u.hostname)) || sub.endpoint.length > 1000) return false;
    const p = unb64u(sub.keys?.p256dh || "");
    const a = unb64u(sub.keys?.auth || "");
    return p.length === 65 && p[0] === 4 && a.length === 16;
  } catch { return false; }
}

/* Send one notification to every phone a user turned alerts on for. Dead subscriptions are dropped. */
export async function pushToUser(S, uid, msg, subject) {
  const rec = await S.get("push/" + uid);
  const subs = Object.entries(rec?.subs || {});
  if (!subs.length) return { sent: 0, failed: 0 };
  const v = await vapidKeys(S);
  const body = JSON.stringify(msg);
  let sent = 0, failed = 0;
  const dead = [];
  await Promise.all(subs.map(async ([id, s]) => {
    try {
      const r = await fetch(s.endpoint, {
        method: "POST",
        headers: {
          authorization: await vapidHeader(v, s.endpoint, subject),
          "content-encoding": "aes128gcm",
          "content-type": "application/octet-stream",
          ttl: "86400",
          urgency: "high",
        },
        body: await encryptPayload(body, s.p256dh, s.auth),
        signal: AbortSignal.timeout(6000),
      });
      if (r.status === 404 || r.status === 410) dead.push(id);
      if (r.ok) sent++; else { failed++; console.log("push", r.status, (await r.text().catch(() => "")).slice(0, 200)); }
    } catch (e) { failed++; console.log("push error", String(e)); }
  }));
  if (dead.length) {
    const cur = (await S.get("push/" + uid)) || { subs: {} };
    for (const id of dead) delete cur.subs[id];
    await S.setJSON("push/" + uid, cur);
  }
  return { sent, failed };
}
