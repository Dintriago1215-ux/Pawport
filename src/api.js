// Platform-independent PAWPORT API. The caller passes a key-value store with
// get / getWithMetadata / setJSON(onlyIfNew|onlyIfMatch) / list({prefix}) / delete.
import { createHash, randomBytes } from "node:crypto";

const COLLS = new Set(["pets", "tags", "logs", "scans", "config"]);
const KINDS = new Set(["id", "feed", "walk", "sitter"]);
const DOC_ID = /^[A-Za-z0-9_-]{1,80}$/;
const CODE = /^[a-z0-9]{4,24}$/;
const KEY = /^[A-Za-z0-9_-]{20,100}$/;
const MAX_BODY = 400_000;
const MAX_TEXT = 2000;
const LIMITS = { pets: 20, tags: 100, members: 10 };

let S = null;
const store = () => S;
const sha = (s) => createHash("sha256").update(String(s)).digest("hex");
const rid = (n = 10) => {
  const a = "abcdefghjkmnpqrstuvwxyz23456789";
  return [...randomBytes(n)].map((b) => a[b % a.length]).join("");
};
const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
const merge = (a, b) => {
  const o = { ...(a || {}) };
  for (const [k, v] of Object.entries(b)) o[k] = isObj(v) && isObj(a?.[k]) ? merge(a[k], v) : v;
  return o;
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

class HttpError extends Error {
  constructor(status, code) { super(code); this.status = status; this.code = code; }
}
const fail = (status, code) => { throw new HttpError(status, code); };

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" },
  });

async function readBody(req) {
  const t = await req.text();
  if (t.length > MAX_BODY) fail(413, "too_large");
  if (!t) return {};
  try { const v = JSON.parse(t); if (!isObj(v)) fail(400, "bad"); return v; } catch (e) { if (e instanceof HttpError) throw e; fail(400, "bad"); }
}

const getJ = (key) => store().get(key, { type: "json" });
const setJ = (key, v, opts) => store().setJSON(key, v, opts);

/* Read-modify-write with an ETag guard so two people writing at once never lose each other's change. */
async function mutate(key, fn) {
  for (let i = 0; i < 8; i++) {
    const r = await store().getWithMetadata(key, { type: "json" });
    const cur = r ? r.data : null;
    const next = await fn(cur);
    if (next === undefined) return cur;
    const res = await setJ(key, next, r?.etag ? { onlyIfMatch: r.etag } : { onlyIfNew: true });
    if (!res || res.modified !== false) return next;
    await sleep(30 + Math.random() * 120);
  }
  fail(409, "busy");
}

/* ---------- validation ---------- */
function cleanText(v, max = MAX_TEXT) {
  if (v == null) return v;
  if (typeof v === "string") return v.slice(0, max);
  if (typeof v === "number" || typeof v === "boolean") return v;
  return undefined;
}
function cleanDeep(v, depth = 0) {
  if (depth > 6) return undefined;
  if (v === null) return null;
  if (Array.isArray(v)) return v.slice(0, 50).map((x) => cleanDeep(x, depth + 1));
  if (isObj(v)) {
    const o = {};
    for (const [k, x] of Object.entries(v).slice(0, 200)) {
      if (!/^[A-Za-z0-9_-]{1,40}$/.test(k)) continue;
      const c = cleanDeep(x, depth + 1);
      if (c !== undefined) o[k] = c;
    }
    return o;
  }
  return cleanText(v);
}
function cleanPet(d) {
  const o = cleanDeep(d);
  if (o.photo != null && o.photo !== null) {
    if (typeof d.photo !== "string" || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(d.photo) || d.photo.length > 200_000) delete o.photo;
    else o.photo = d.photo;
  }
  return o;
}

/* ---------- auth ---------- */
async function auth(req) {
  const m = (req.headers.get("authorization") || "").match(/^Bearer (\S+)$/);
  if (!m || !KEY.test(m[1])) return null;
  const k = await getJ("k/" + sha(m[1]));
  return k ? { ...k, kh: sha(m[1]) } : null;
}
const need = (a) => a || fail(401, "auth");
const owner = (a) => (need(a).role === "owner" ? a : fail(403, "forbidden"));

/* ---------- rate limits ---------- */
async function allow(key, max, windowMs) {
  let ok = true;
  await mutate("r/" + key, (cur) => {
    const t = Date.now();
    const c = cur && t - cur.t0 < windowMs ? cur : { t0: t, n: 0 };
    if (c.n >= max) { ok = false; return undefined; }
    return { t0: c.t0, n: c.n + 1 };
  });
  return ok;
}
const clientIp = (req, ctx) => ctx?.ip || req.headers.get("x-nf-client-connection-ip") || req.headers.get("x-forwarded-for") || "0";

/* ---------- household data ---------- */
const P = (hh) => `h/${hh}/c/`;
async function listDocs(prefix, filter, limit) {
  const { blobs } = await store().list({ prefix });
  let keys = blobs.map((b) => b.key);
  if (filter) keys = keys.filter(filter);
  keys.sort().reverse();
  if (limit) keys = keys.slice(0, limit);
  const docs = await Promise.all(keys.map(async (k) => { const d = await getJ(k); return d ? { ...d, id: k.slice(k.lastIndexOf("/") + 1) } : null; }));
  return docs.filter(Boolean);
}
function dayMinus(day, n) {
  const d = new Date(day + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() - n);
  return d.toISOString().slice(0, 10);
}

async function getData(a, url) {
  const pid = url.searchParams.get("pid") || "";
  const days = Math.min(400, Math.max(1, parseInt(url.searchParams.get("days") || "30", 10) || 30));
  const today = /^\d{4}-\d{2}-\d{2}$/.test(url.searchParams.get("today") || "") ? url.searchParams.get("today") : new Date().toISOString().slice(0, 10);
  const from = dayMinus(today, days + 1);
  const base = P(a.hh);
  const [pets, tags, config] = await Promise.all([listDocs(base + "pets/"), listDocs(base + "tags/"), listDocs(base + "config/")]);
  let logs = [], scans = [];
  if (pid && DOC_ID.test(pid)) {
    [logs, scans] = await Promise.all([
      listDocs(`${base}logs/${pid}_`, (k) => k.slice(-10) >= from, days + 2),
      listDocs(`${base}scans/${pid}_`, null, 50),
    ]);
  }
  return { pets, tags, config, logs, scans };
}

async function putDoc(a, coll, id, data) {
  if (coll === "scans") fail(403, "forbidden");
  if (coll !== "logs") owner(a);
  const key = P(a.hh) + coll + "/" + id;
  if (coll === "pets") {
    const pets = await store().list({ prefix: P(a.hh) + "pets/" });
    if (!pets.blobs.some((b) => b.key === key) && pets.blobs.length >= LIMITS.pets) fail(400, "limit");
    const doc = cleanPet(data);
    await setJ(key, doc);
    return doc;
  }
  if (coll === "tags") {
    if (!CODE.test(id)) fail(400, "bad");
    const doc = cleanDeep(data);
    if (!KINDS.has(doc.kind) || !DOC_ID.test(doc.petId || "")) fail(400, "bad");
    if (!(await getJ(P(a.hh) + "pets/" + doc.petId))) fail(400, "bad");
    const tags = await store().list({ prefix: P(a.hh) + "tags/" });
    if (!tags.blobs.some((b) => b.key === key) && tags.blobs.length >= LIMITS.tags) fail(400, "limit");
    await mutate("t/" + id, (cur) => {
      if (cur && cur.hh !== a.hh) fail(409, "taken");
      return { hh: a.hh, petId: doc.petId, kind: doc.kind };
    });
    await setJ(key, doc);
    return doc;
  }
  if (coll === "config") {
    if (id !== "main") fail(400, "bad");
    const doc = cleanDeep(data);
    await setJ(key, doc);
    return doc;
  }
  if (coll === "logs") {
    const m = id.match(/^([A-Za-z0-9-]{1,60})_(\d{4}-\d{2}-\d{2})$/);
    if (!m) fail(400, "bad");
    const doc = cleanDeep(data);
    doc.petId = m[1];
    doc.day = m[2];
    doc.entries = stampEntries(a, doc.entries, {});
    const res = await mutate(key, (cur) => {
      if (cur) return merge(cur, { entries: doc.entries, touched: Date.now() });
      return doc;
    });
    return res;
  }
}

function stampEntries(a, entries, cur) {
  const out = {};
  if (!isObj(entries)) return out;
  for (const [eid, e] of Object.entries(entries).slice(0, 100)) {
    if (!/^[A-Za-z0-9_-]{1,30}$/.test(eid)) continue;
    if (e === null) {
      const old = cur?.[eid];
      if (old && a.role !== "owner" && old.by !== a.mid) fail(403, "forbidden");
      out[eid] = null;
      continue;
    }
    if (!isObj(e)) continue;
    if (cur?.[eid]) continue; // entries are never edited in place
    const c = cleanDeep(e);
    if (typeof c.at !== "number") continue;
    c.by = a.mid;
    c.who = a.name;
    out[eid] = c;
  }
  return out;
}

async function patchDoc(a, coll, id, patch) {
  need(a);
  if (coll === "scans" || coll === "config" && a.role !== "owner") fail(403, "forbidden");
  const key = P(a.hh) + coll + "/" + id;
  if (a.role !== "owner") {
    if (coll === "pets") {
      const keys = Object.keys(patch);
      if (!keys.length || keys.some((k) => k !== "walk")) fail(403, "forbidden");
    } else if (coll !== "logs") fail(403, "forbidden");
  }
  const res = await mutate(key, (cur) => {
    if (!cur) fail(404, "missing");
    let p;
    if (coll === "logs") {
      p = { entries: stampEntries(a, patch.entries, cur.entries || {}), touched: Date.now() };
    } else if (coll === "pets") {
      p = cleanPet(patch);
      if (patch.photo === null) p.photo = null;
      if ("walk" in patch) {
        p.walk = isObj(patch.walk) && typeof patch.walk.start === "number" ? { start: patch.walk.start, by: a.mid, who: a.name } : null;
      }
    } else if (coll === "tags") {
      p = {};
      for (const k of ["label", "written", "locked"]) if (k in patch) p[k] = cleanText(patch[k], 60);
    } else p = cleanDeep(patch);
    const next = merge(cur, p);
    if (coll === "logs" && isObj(next.entries)) for (const [k, v] of Object.entries(next.entries)) if (v === null) delete next.entries[k];
    return next;
  });
  return res;
}

async function delDoc(a, coll, id) {
  owner(a);
  if (coll === "tags") {
    const idx = await getJ("t/" + id);
    if (idx && idx.hh === a.hh) await store().delete("t/" + id);
  }
  await store().delete(P(a.hh) + coll + "/" + id);
}

/* ---------- members ---------- */
async function createMember(hh, name, role) {
  const key = randomBytes(32).toString("base64url");
  const mid = rid(10);
  const kh = sha(key);
  await setJ("k/" + kh, { hh, mid, role, name });
  await mutate(`h/${hh}/members`, (cur) => {
    const m = cur || {};
    if (Object.keys(m).length >= LIMITS.members) fail(400, "limit");
    return { ...m, [mid]: { name, role, kh, createdAt: Date.now() } };
  });
  return { key, mid, role, name };
}
async function me(a) {
  const out = { mid: a.mid, role: a.role, name: a.name };
  if (a.role === "owner") {
    const m = (await getJ(`h/${a.hh}/members`)) || {};
    out.members = Object.entries(m).map(([mid, x]) => ({ mid, name: x.name, role: x.role, createdAt: x.createdAt }));
  }
  return out;
}

/* ---------- public tag pages ---------- */
async function publicTag(code) {
  const idx = await getJ("t/" + code);
  if (!idx) return { status: "unclaimed" };
  const p = await getJ(`h/${idx.hh}/c/pets/${idx.petId}`);
  if (!p) return { status: "unclaimed" };
  if (idx.kind !== "id") return { status: "claimed", kind: idx.kind, pet: { name: p.name, photo: p.photo || null } };
  const s = { phone: true, email: false, health: true, chip: false, address: false, ...(p.show || {}) };
  const pet = { name: p.name, species: p.species, breed: p.breed, color: p.color, sex: p.sex, photo: p.photo || null, ownerName: p.ownerName };
  if (s.phone) Object.assign(pet, { phone: p.phone, phone2Name: p.phone2Name, phone2: p.phone2 });
  if (s.email) pet.email = p.email;
  if (s.health) Object.assign(pet, { allergies: p.allergies, meds: p.meds, health: p.health });
  if (s.chip) pet.chip = p.chip;
  if (s.address) pet.address = p.address;
  const L = p.lost || {};
  pet.lost = L.on ? { on: true, since: L.since, msg: L.msg, where: L.where, when: L.when, reward: L.reward } : { on: false };
  return { status: "claimed", kind: "id", pet };
}
async function addScan(code, data) {
  const idx = await getJ("t/" + code);
  if (!idx) fail(404, "missing");
  const at = Date.now();
  const id = `${idx.petId}_${String(at).padStart(15, "0")}_${rid(5)}`;
  await setJ(`h/${idx.hh}/c/scans/${id}`, { petId: idx.petId, tagId: code, at, ...data });
  return idx;
}

/* ---------- router ---------- */
export async function handle(req, context, s) {
  S = s;
  try {
    const url = new URL(req.url);
    const parts = url.pathname.replace(/^\/api\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
    const m = req.method;
    const a = await auth(req);
    const [r0, r1, r2, r3] = parts;

    if (r0 === "household" && m === "POST") {
      const b = await readBody(req);
      if (!(await allow("hh:" + sha(clientIp(req, context)), 10, 3600_000))) fail(429, "slow");
      const name = cleanText(String(b.name || "Owner"), 40).trim() || "Owner";
      const hh = rid(12);
      const mem = await createMember(hh, name, "owner");
      return json({ ...mem, hh: undefined });
    }
    if (r0 === "me" && m === "GET") return json(await me(need(a)));
    if (r0 === "me" && m === "PATCH") {
      need(a);
      const b = await readBody(req);
      const name = cleanText(String(b.name || ""), 40).trim();
      if (!name) fail(400, "bad");
      await mutate("k/" + a.kh, (cur) => (cur ? { ...cur, name } : fail(401, "auth")));
      await mutate(`h/${a.hh}/members`, (cur) => (cur?.[a.mid] ? { ...cur, [a.mid]: { ...cur[a.mid], name } } : cur || {}));
      return json(await me({ ...a, name }));
    }
    if (r0 === "members") {
      owner(a);
      if (m === "POST" && !r1) {
        const b = await readBody(req);
        const name = cleanText(String(b.name || ""), 40).trim();
        if (!name) fail(400, "bad");
        const role = b.role === "owner" ? "owner" : "sitter";
        return json(await createMember(a.hh, name, role));
      }
      if (m === "DELETE" && r1) {
        if (r1 === a.mid) fail(400, "self");
        let kh = null;
        await mutate(`h/${a.hh}/members`, (cur) => {
          if (!cur?.[r1]) fail(404, "missing");
          kh = cur[r1].kh;
          const n = { ...cur };
          delete n[r1];
          return n;
        });
        if (kh) await store().delete("k/" + kh);
        return json({ ok: true });
      }
      fail(405, "method");
    }
    if (r0 === "data" && m === "GET") return json(await getData(need(a), url));
    if (r0 === "doc") {
      need(a);
      if (!COLLS.has(r1) || !DOC_ID.test(r2 || "")) fail(400, "bad");
      if (m === "PUT") { const b = await readBody(req); if (!isObj(b.data)) fail(400, "bad"); return json({ doc: { ...(await putDoc(a, r1, r2, b.data)), id: r2 } }); }
      if (m === "PATCH") { const b = await readBody(req); if (!isObj(b.patch)) fail(400, "bad"); return json({ doc: { ...(await patchDoc(a, r1, r2, b.patch)), id: r2 } }); }
      if (m === "DELETE") { await delDoc(a, r1, r2); return json({ ok: true }); }
      fail(405, "method");
    }
    if (r0 === "public" && r1 === "tag" && CODE.test(r2 || "")) {
      if (m === "GET" && !r3) return json(await publicTag(r2));
      if (m === "POST" && r3 === "scan") {
        const idx = await getJ("t/" + r2);
        if (!idx) return json({ ok: true, skipped: "unclaimed" });
        if (a && a.hh === idx.hh) return json({ ok: true, skipped: "member" });
        if (!(await allow("s:" + sha(clientIp(req, context) + r2), 1, 600_000))) return json({ ok: true, skipped: "recent" });
        await addScan(r2, { kind: "scan" });
        return json({ ok: true });
      }
      if (m === "POST" && r3 === "found") {
        const b = await readBody(req);
        const d = { where: cleanText(String(b.where || ""), 160).trim(), contact: cleanText(String(b.contact || ""), 80).trim(), msg: cleanText(String(b.msg || ""), 500).trim() };
        if (!d.where && !d.contact && !d.msg) fail(400, "empty");
        if (!(await allow("f:" + sha(clientIp(req, context) + r2), 5, 3600_000))) fail(429, "slow");
        await addScan(r2, { kind: "found", ...d });
        return json({ ok: true });
      }
    }
    fail(404, "not_found");
  } catch (e) {
    if (e instanceof HttpError) return json({ error: e.code }, e.status);
    console.error(e);
    return json({ error: "server" }, 500);
  }
}
