// Paw 360 API v2: email + password accounts (owner or caretaker), households, dogs, tags,
// care logs, lost / recovery mode, finder returns and phone alerts.
// The caller passes a key-value store with get / getWithMetadata / setJSON(onlyIfNew|onlyIfMatch) /
// list({prefix}) / delete / deleteRange.
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { vapidKeys, pushToUser, validSubscription } from "./push.js";

const ID = /^[A-Za-z0-9_-]{1,80}$/;
const CODE = /^[a-z0-9]{4,24}$/;
const TOKEN = /^[A-Za-z0-9_-]{20,100}$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;
const MAX_BODY = 400_000;
const LIMITS = { pets: 20, tags: 100, members: 12, homes: 30, subs: 10, sessions: 20, returns: 30 };
const LOG_TYPES = new Set(["meal", "meds", "walk", "water", "potty", "treat", "groom", "note"]);
const LAST_TYPES = ["meal", "meds", "walk"];
const PBKDF2_ITER = 100_000; // the most WebCrypto allows in Workers
const SESSION_MS = 180 * 864e5;
const INVITE_MS = 7 * 864e5;
export const SHOW_DEFAULT = { owner: true, phone: true, email: false, address: false, chip: true, medical: true, log: true };
const PET_FIELDS = {
  name: 40, species: 20, breed: 60, color: 60, sex: 20, birthday: 20, weight: 20, chip: 40,
  ownerName: 60, phone: 30, phone2Name: 40, phone2: 30, email: 120, address: 200,
  medical: 600, allergies: 300, meds: 600, vet: 80, vetPhone: 30, notes: 1000,
};
const CARE_FIELDS = { food: 300, feeding: 400, medsSchedule: 400, routine: 600, notes: 1000 };

let S = null;
const sha = (s) => createHash("sha256").update(String(s)).digest("hex");
const rid = (n = 10) => {
  const a = "abcdefghjkmnpqrstuvwxyz23456789";
  return [...randomBytes(n)].map((b) => a[b % a.length]).join("");
};
const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const txt = (v, max) => (v == null ? "" : String(v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, max));
const pad = (n) => String(n).padStart(15, "0");
const safeEq = (a, b) => {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && timingSafeEqual(x, y);
};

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

const getJ = (k) => S.get(k);
const setJ = (k, v, o) => S.setJSON(k, v, o);
const del = (k) => S.delete(k);

/* Read-modify-write with a version guard so two phones writing at once never lose each other's change.
   fn returns the new value, or undefined to leave the record as it is. */
async function mutate(key, fn) {
  for (let i = 0; i < 8; i++) {
    const r = await S.getWithMetadata(key);
    const cur = r ? r.data : null;
    const next = await fn(cur);
    if (next === undefined) return cur;
    const res = await setJ(key, next, r?.etag ? { onlyIfMatch: r.etag } : { onlyIfNew: true });
    if (!res || res.modified !== false) return next;
    await sleep(20 + Math.random() * 80);
  }
  fail(409, "busy");
}

async function listDocs(prefix, { filter, limit, newest } = {}) {
  const { blobs } = await S.list({ prefix });
  let keys = blobs.map((b) => b.key);
  if (filter) keys = keys.filter(filter);
  keys.sort();
  if (newest) keys.reverse();
  if (limit) keys = keys.slice(0, limit);
  const docs = await Promise.all(keys.map(async (k) => {
    const d = await getJ(k);
    return d ? { ...d, id: k.slice(k.lastIndexOf("/") + 1) } : null;
  }));
  return docs.filter(Boolean);
}

/* ---------- rate limits (fixed windows; expired windows are swept now and then) ---------- */
async function allow(key, max, windowMs) {
  const now = Date.now();
  const end = (Math.floor(now / windowMs) + 1) * windowMs;
  let ok = true;
  await mutate(`r/${pad(end)}/${key}`, (cur) => {
    const n = cur?.n || 0;
    if (n >= max) { ok = false; return undefined; }
    return { n: n + 1 };
  });
  if (Math.random() < 0.03) await S.deleteRange("r/", "r/" + pad(now));
  return ok;
}
const clientIp = (req, ctx) => ctx?.ip || req.headers.get("x-forwarded-for") || "0";

/* ---------- accounts ---------- */
async function hashPassword(pw, saltB64, iter) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: Buffer.from(saltB64, "base64"), iterations: iter }, key, 256);
  return Buffer.from(bits).toString("base64");
}
async function newPassword(pw) {
  const s = randomBytes(16).toString("base64");
  return { s, i: PBKDF2_ITER, h: await hashPassword(pw, s, PBKDF2_ITER) };
}
function checkPassword(pw) {
  if (typeof pw !== "string" || pw.length < 8) fail(400, "weak_password");
  if (pw.length > 200) fail(400, "bad");
  return pw;
}
const publicUser = (u) => ({ uid: u.uid, name: u.name, email: u.email, phone: u.phone || "", type: u.type, at: u.at });

async function newSession(uid) {
  const token = randomBytes(32).toString("base64url");
  const kh = sha(token);
  const now = Date.now();
  await setJ("s/" + kh, { uid, at: now, exp: now + SESSION_MS });
  let drop = [];
  await mutate("u/" + uid, (cur) => {
    drop = [];
    if (!cur) fail(500, "server");
    const sess = [...(cur.sess || []), { kh, at: now }];
    while (sess.length > LIMITS.sessions) drop.push(sess.shift().kh);
    return { ...cur, sess };
  });
  for (const d of drop) await del("s/" + d);
  return token;
}

async function auth(req) {
  const m = (req.headers.get("authorization") || "").match(/^Bearer (\S+)$/);
  if (!m || !TOKEN.test(m[1])) return null;
  const kh = sha(m[1]);
  const s = await getJ("s/" + kh);
  if (!s || s.exp < Date.now()) return null;
  const u = await getJ("u/" + s.uid);
  return u ? { ...u, kh } : null;
}
const need = (a) => a || fail(401, "auth");

async function signup(req, ctx, b) {
  if (!(await allow("su:" + sha(clientIp(req, ctx)), 10, 3600e3))) fail(429, "slow");
  const email = txt(b.email, 254).toLowerCase();
  if (!EMAIL.test(email)) fail(400, "bad_email");
  const name = txt(b.name, 40);
  if (!name) fail(400, "need_name");
  const pw = checkPassword(b.password);
  const type = b.type === "caretaker" ? "caretaker" : "owner";
  const uid = rid(12);
  const claim = await setJ("e/" + sha(email), { uid }, { onlyIfNew: true });
  if (claim && claim.modified === false) fail(409, "email_taken");
  const u = { uid, email, name, phone: txt(b.phone, 30), type, at: Date.now(), homes: [], sess: [], pw: await newPassword(pw) };
  await setJ("u/" + uid, u);
  return { token: await newSession(uid), user: publicUser(u) };
}

async function login(req, ctx, b) {
  const email = txt(b.email, 254).toLowerCase();
  const pw = typeof b.password === "string" ? b.password.slice(0, 200) : "";
  if (!(await allow("li:" + sha(email), 10, 900e3)) || !(await allow("lip:" + sha(clientIp(req, ctx)), 40, 900e3))) fail(429, "slow");
  const e = EMAIL.test(email) ? await getJ("e/" + sha(email)) : null;
  const u = e ? await getJ("u/" + e.uid) : null;
  const p = u?.pw || { s: "AAAAAAAAAAAAAAAAAAAAAA==", i: PBKDF2_ITER, h: "" };
  const h = await hashPassword(pw, p.s, p.i); // runs even for unknown emails, so timing reveals nothing
  if (!u || !safeEq(h, p.h)) fail(401, "wrong_login");
  return { token: await newSession(u.uid), user: publicUser(u) };
}

async function logout(a) {
  await del("s/" + a.kh);
  await mutate("u/" + a.uid, (cur) => (cur ? { ...cur, sess: (cur.sess || []).filter((s) => s.kh !== a.kh) } : undefined));
}

async function changePassword(a, b) {
  const p = a.pw;
  if (!safeEq(await hashPassword(String(b.current || "").slice(0, 200), p.s, p.i), p.h)) fail(403, "wrong_password");
  const pw = await newPassword(checkPassword(b.next));
  let drop = [];
  await mutate("u/" + a.uid, (cur) => {
    drop = (cur.sess || []).filter((s) => s.kh !== a.kh).map((s) => s.kh);
    return { ...cur, pw, sess: (cur.sess || []).filter((s) => s.kh === a.kh) };
  });
  for (const d of drop) await del("s/" + d); // other phones are signed out
}

async function patchMe(a, b) {
  const next = await mutate("u/" + a.uid, (cur) => {
    if (!cur) fail(401, "auth");
    const o = { ...cur };
    if ("name" in b) { o.name = txt(b.name, 40); if (!o.name) fail(400, "need_name"); }
    if ("phone" in b) o.phone = txt(b.phone, 30);
    if ("type" in b) o.type = b.type === "caretaker" ? "caretaker" : "owner";
    return o;
  });
  return publicUser(next);
}

/* ---------- households ---------- */
async function membership(a, hh, ownerOnly) {
  need(a);
  if (!ID.test(hh || "")) fail(400, "bad");
  const h = await getJ("h/" + hh);
  const m = h?.members?.[a.uid];
  if (!m) fail(403, "forbidden");
  if (ownerOnly && m.role !== "owner") fail(403, "owner_only");
  return { h, role: m.role };
}
async function addHome(uid, hh) {
  await mutate("u/" + uid, (cur) => {
    if (!cur || (cur.homes || []).includes(hh)) return undefined;
    return { ...cur, homes: [...(cur.homes || []), hh].slice(-LIMITS.homes) };
  });
}
async function ownHome(a) {
  for (const hh of a.homes || []) {
    const h = await getJ("h/" + hh);
    if (h?.by === a.uid && h.members?.[a.uid]?.role === "owner") return hh;
  }
  const hh = rid(12);
  await setJ("h/" + hh, { by: a.uid, at: Date.now(), members: { [a.uid]: { role: "owner", at: Date.now() } } });
  await addHome(a.uid, hh);
  return hh;
}
async function membersOf(h) {
  return Promise.all(Object.entries(h.members || {}).map(async ([uid, m]) => {
    const u = await getJ("u/" + uid);
    return { uid, role: m.role, at: m.at, name: u?.name || "Former member", phone: u?.phone || "" };
  }));
}

/* ---------- dogs ---------- */
const PK = (hh, pid) => `h/${hh}/pets/${pid}`;
function cleanPetPatch(b) {
  const o = {};
  for (const [k, max] of Object.entries(PET_FIELDS)) if (k in b) o[k] = txt(b[k], max);
  if ("species" in o) o.species = o.species.toLowerCase() === "cat" ? "Cat" : "Dog";
  if (isObj(b.care)) { o.care = {}; for (const [k, max] of Object.entries(CARE_FIELDS)) if (k in b.care) o.care[k] = txt(b.care[k], max); }
  if (isObj(b.show)) { o.show = {}; for (const k of Object.keys(SHOW_DEFAULT)) if (k in b.show) o.show[k] = !!b.show[k]; }
  if (isObj(b.alerts)) o.alerts = { scan: !!b.alerts.scan };
  if ("photo" in b) {
    if (b.photo === null || b.photo === "") o.photo = null;
    else if (typeof b.photo === "string" && b.photo.length <= 200_000 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(b.photo)) o.photo = b.photo;
  }
  return o;
}
const petSummary = (p) => ({
  id: p.id, name: p.name, photo: p.photo || null, breed: p.breed || "", species: p.species || "Dog",
  lost: { on: !!p.lost?.on }, recovery: { on: !!p.recovery?.on }, last: p.last || {}, walk: p.walk || null,
});

async function createPet(a, b) {
  need(a);
  const name = txt(b.name, 40);
  if (!name) fail(400, "need_name");
  const hh = await ownHome({ ...a, homes: (await getJ("u/" + a.uid))?.homes || [] });
  const n = (await S.list({ prefix: `h/${hh}/pets/` })).blobs.length;
  if (n >= LIMITS.pets) fail(400, "limit");
  const pid = rid(10);
  const pet = {
    name, species: String(b.species || "").toLowerCase() === "cat" ? "Cat" : "Dog", ownerName: a.name, phone: a.phone || "", email: a.email,
    show: { ...SHOW_DEFAULT }, alerts: { scan: true }, lost: { on: false }, recovery: { on: false }, at: Date.now(), by: a.uid,
    ...cleanPetPatch({ photo: b.photo }),
  };
  await setJ(PK(hh, pid), pet);
  const out = { hh, pid };
  if (CODE.test(b.code || "")) {
    try { await linkTag(a, b.code, { hh, pid }); out.tag = b.code; } catch (e) { out.tagError = e.code || "server"; }
  }
  return out;
}

async function petDetail(a, hh, pid, url) {
  const { h, role } = await membership(a, hh);
  if (!ID.test(pid || "")) fail(400, "bad");
  const pet = await getJ(PK(hh, pid));
  if (!pet) fail(404, "missing");
  const days = Math.min(60, Math.max(1, parseInt(url.searchParams.get("days") || "7", 10) || 7));
  const q = url.searchParams.get("today") || "";
  const today = DAY.test(q) ? q : new Date().toISOString().slice(0, 10);
  const d = new Date(today + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() - days);
  const from = d.toISOString().slice(0, 10);
  const owner = role === "owner";
  const [logs, events, tags, members] = await Promise.all([
    listDocs(`h/${hh}/logs/${pid}_`, { filter: (k) => k.slice(-10) >= from }),
    owner ? listDocs(`h/${hh}/ev/${pid}_`, { newest: true, limit: 30 }) : [],
    owner ? listDocs(`h/${hh}/tags/`).then((t) => t.filter((x) => x.petId === pid)) : [],
    membersOf(h),
  ]);
  return { hh, role, pet: { ...pet, id: pid }, logs, events, tags, members };
}

async function patchPet(a, hh, pid, b) {
  await membership(a, hh, true);
  const p = cleanPetPatch(b);
  if ("name" in p && !p.name) fail(400, "need_name");
  return mutate(PK(hh, pid), (cur) => {
    if (!cur) fail(404, "missing");
    const next = { ...cur, ...p };
    if (p.care) next.care = { ...(cur.care || {}), ...p.care };
    if (p.show) next.show = { ...SHOW_DEFAULT, ...(cur.show || {}), ...p.show };
    return next;
  });
}

async function setStatus(a, hh, pid, b) {
  await membership(a, hh, true);
  const now = Date.now();
  let ev = null;
  const pet = await mutate(PK(hh, pid), (cur) => {
    ev = null;
    if (!cur) fail(404, "missing");
    if (b.status === "lost") {
      if (!cur.lost?.on) ev = "lost";
      return { ...cur, lost: { on: true, since: cur.lost?.on ? cur.lost.since : now, msg: txt(b.msg, 300), reward: txt(b.reward, 60) } };
    }
    if (b.status === "home") {
      if (cur.lost?.on || cur.recovery?.on) ev = "home";
      return { ...cur, lost: { on: false }, recovery: { on: false } };
    }
    fail(400, "bad");
  });
  if (ev) await addEvent(hh, pid, { type: ev, who: a.name });
  return pet;
}

async function deletePet(a, hh, pid) {
  await membership(a, hh, true);
  if (!(await getJ(PK(hh, pid)))) fail(404, "missing");
  for (const t of await listDocs(`h/${hh}/tags/`)) {
    if (t.petId !== pid) continue;
    const idx = await getJ("t/" + t.id);
    if (idx?.hh === hh) await del("t/" + t.id);
    await del(`h/${hh}/tags/${t.id}`);
  }
  await S.deleteRange(`h/${hh}/logs/${pid}_`, `h/${hh}/logs/${pid}_\uffff`);
  await S.deleteRange(`h/${hh}/ev/${pid}_`, `h/${hh}/ev/${pid}_\uffff`);
  await del(PK(hh, pid));
}

/* ---------- care log ---------- */
async function addLog(a, hh, pid, b) {
  await membership(a, hh);
  const day = DAY.test(b.day || "") ? b.day : fail(400, "bad");
  const e = isObj(b.entry) ? b.entry : fail(400, "bad");
  const type = LOG_TYPES.has(e.type) ? e.type : fail(400, "bad");
  const eid = /^[A-Za-z0-9_-]{4,30}$/.test(e.id || "") ? e.id : rid(10);
  const now = Date.now();
  const at = Number.isFinite(e.at) ? Math.min(e.at, now + 5 * 60e3) : now;
  const entry = { type, at, by: a.uid, who: a.name };
  if (e.amount) entry.amount = txt(e.amount, 30);
  if (e.note) entry.note = txt(e.note, 500);
  if (e.med) entry.med = txt(e.med, 80);
  if (Number.isFinite(e.dur)) entry.dur = Math.max(0, Math.min(e.dur, 864e5));
  if (!(await getJ(PK(hh, pid)))) fail(404, "missing");
  await mutate(`h/${hh}/logs/${pid}_${day}`, (cur) => {
    const c = cur || { petId: pid, day, entries: {} };
    if (c.entries[eid]) return undefined;
    if (Object.keys(c.entries).length >= 200) fail(400, "limit");
    return { ...c, entries: { ...c.entries, [eid]: entry } };
  });
  if (LAST_TYPES.includes(type)) {
    await mutate(PK(hh, pid), (cur) => {
      if (!cur || (cur.last?.[type] && cur.last[type].at >= at)) return undefined;
      return { ...cur, last: { ...(cur.last || {}), [type]: { at, who: a.name, eid, day } } };
    });
  }
  return { id: eid, ...entry };
}

async function deleteLog(a, hh, pid, day, eid) {
  const { role } = await membership(a, hh);
  if (!DAY.test(day || "") || !ID.test(eid || "")) fail(400, "bad");
  let removed = null;
  await mutate(`h/${hh}/logs/${pid}_${day}`, (cur) => {
    const e = cur?.entries?.[eid];
    if (!e) fail(404, "missing");
    if (role !== "owner" && e.by !== a.uid) fail(403, "forbidden");
    removed = e;
    const entries = { ...cur.entries };
    delete entries[eid];
    return { ...cur, entries };
  });
  const pet = await getJ(PK(hh, pid));
  if (removed && LAST_TYPES.includes(removed.type) && pet?.last?.[removed.type]?.eid === eid) {
    let best = null;
    for (const l of await listDocs(`h/${hh}/logs/${pid}_`, { newest: true, limit: 30 })) {
      for (const [id, e] of Object.entries(l.entries || {})) {
        if (e.type === removed.type && (!best || e.at > best.at)) best = { at: e.at, who: e.who, eid: id, day: l.day };
      }
    }
    await mutate(PK(hh, pid), (cur) => (cur ? { ...cur, last: { ...(cur.last || {}), [removed.type]: best } } : undefined));
  }
}

async function walk(a, hh, pid, b) {
  await membership(a, hh);
  if (b.action === "start") {
    await mutate(PK(hh, pid), (cur) => {
      if (!cur) fail(404, "missing");
      return cur.walk?.start ? undefined : { ...cur, walk: { start: Date.now(), by: a.uid, who: a.name } };
    });
    return { ok: true };
  }
  if (b.action === "cancel") {
    await mutate(PK(hh, pid), (cur) => (cur ? { ...cur, walk: null } : fail(404, "missing")));
    return { ok: true };
  }
  if (b.action === "end") {
    let w = null;
    await mutate(PK(hh, pid), (cur) => {
      if (!cur) fail(404, "missing");
      w = cur.walk;
      return w ? { ...cur, walk: null } : undefined;
    });
    if (!w) fail(409, "no_walk");
    return addLog(a, hh, pid, { day: b.day, entry: { type: "walk", at: Date.now(), dur: Date.now() - w.start, note: b.note, id: b.id } });
  }
  fail(400, "bad");
}

/* ---------- tags ---------- */
async function linkTag(a, code, b) {
  if (!CODE.test(code || "")) fail(400, "bad");
  const { hh, pid } = b;
  await membership(a, hh, true);
  if (!ID.test(pid || "") || !(await getJ(PK(hh, pid)))) fail(404, "missing");
  const tk = `h/${hh}/tags/${code}`;
  const existing = await getJ(tk);
  if (!existing && (await S.list({ prefix: `h/${hh}/tags/` })).blobs.length >= LIMITS.tags) fail(400, "limit");
  await mutate("t/" + code, (cur) => {
    if (cur?.pid && cur.hh !== hh) fail(409, "taken");
    return { hh, pid };
  });
  const doc = { at: existing?.at || Date.now(), petId: pid, label: txt(b.label ?? existing?.label ?? "", 40), written: !!(b.written ?? existing?.written), locked: !!existing?.locked };
  await setJ(tk, doc);
  return { id: code, ...doc };
}
async function patchTag(a, code, b) {
  const t = await getJ("t/" + code);
  if (!t?.hh) fail(404, "missing");
  await membership(a, t.hh, true);
  return mutate(`h/${t.hh}/tags/${code}`, (cur) => {
    if (!cur) fail(404, "missing");
    const o = { ...cur };
    if ("label" in b) o.label = txt(b.label, 40);
    if ("written" in b) o.written = !!b.written;
    if ("locked" in b) o.locked = !!b.locked;
    return o;
  });
}
async function unlinkTag(a, code) {
  const t = await getJ("t/" + code);
  if (!t?.hh) fail(404, "missing");
  await membership(a, t.hh, true);
  await del("t/" + code);
  await del(`h/${t.hh}/tags/${code}`);
}

/* ---------- caretakers & co-owners ---------- */
async function createInvite(a, hh, b) {
  const { h } = await membership(a, hh, true);
  if (Object.keys(h.members || {}).length >= LIMITS.members) fail(400, "limit");
  const token = randomBytes(24).toString("base64url");
  const role = b.role === "owner" ? "owner" : "caretaker";
  await setJ("inv/" + sha(token), { hh, role, by: a.uid, byName: a.name, at: Date.now(), exp: Date.now() + INVITE_MS });
  return { token, role, exp: Date.now() + INVITE_MS };
}
async function readInvite(token) {
  const inv = TOKEN.test(token || "") ? await getJ("inv/" + sha(token)) : null;
  if (!inv || inv.exp < Date.now()) return { valid: false };
  const pets = (await listDocs(`h/${inv.hh}/pets/`)).map((p) => ({ name: p.name, photo: p.photo || null, species: p.species || "Dog" }));
  return { valid: true, role: inv.role, byName: inv.byName, pets };
}
async function acceptInvite(a, token) {
  need(a);
  const key = "inv/" + sha(TOKEN.test(token || "") ? token : "");
  const inv = await getJ(key);
  if (!inv || inv.exp < Date.now()) fail(410, "expired");
  await mutate("h/" + inv.hh, (cur) => {
    if (!cur) fail(410, "expired");
    const m = cur.members || {};
    const ex = m[a.uid];
    if (ex && (ex.role === "owner" || inv.role === "caretaker")) return undefined;
    if (!ex && Object.keys(m).length >= LIMITS.members) fail(400, "limit");
    return { ...cur, members: { ...m, [a.uid]: { role: inv.role, at: Date.now() } } };
  });
  await addHome(a.uid, inv.hh);
  await del(key);
  const pets = await listDocs(`h/${inv.hh}/pets/`);
  return { hh: inv.hh, role: inv.role, pid: pets[0]?.id || null };
}
async function removeMember(a, hh, uid) {
  const { role } = await membership(a, hh);
  if (uid !== a.uid && role !== "owner") fail(403, "owner_only");
  await mutate("h/" + hh, (cur) => {
    const m = { ...(cur?.members || {}) };
    if (!m[uid]) fail(404, "missing");
    const owners = Object.values(m).filter((x) => x.role === "owner").length;
    if (m[uid].role === "owner" && owners <= 1) fail(400, "last_owner");
    delete m[uid];
    return { ...cur, members: m };
  });
  await mutate("u/" + uid, (cur) => (cur ? { ...cur, homes: (cur.homes || []).filter((x) => x !== hh) } : undefined));
}

/* ---------- tag maker: sellers pre-program tags with random links ---------- */
const MAKER_MAX = 5000;
async function makerCreate(a, b) {
  need(a);
  const n = Math.max(1, Math.min(100, parseInt(b.count, 10) || 1));
  if (!(await allow("mk:" + a.uid, 400, 3600e3))) fail(429, "slow");
  const { blobs } = await S.list({ prefix: `mku/${a.uid}/` });
  if (blobs.length + n > MAKER_MAX) fail(400, "limit");
  const out = [];
  const now = Date.now();
  for (let i = 0; i < n; i++) {
    let made = null;
    for (let t = 0; t < 6 && !made; t++) {
      const code = rid(10);
      if (await getJ("t/" + code)) continue;
      const at = now + i;
      const k = `mku/${a.uid}/${pad(at)}_${code}`;
      const rec = { uid: a.uid, at, k, written: false, locked: false };
      const r = await setJ("mk/" + code, rec, { onlyIfNew: true });
      if (r && r.modified === false) continue;
      await setJ(k, { code });
      made = { code, at, written: false, locked: false, activated: false };
    }
    if (!made) fail(500, "server");
    out.push(made);
  }
  return { codes: out };
}
async function makerOwn(a, code) {
  need(a);
  if (!CODE.test(code || "")) fail(400, "bad");
  const rec = await getJ("mk/" + code);
  if (!rec || rec.uid !== a.uid) fail(404, "missing");
  return rec;
}
async function makerPatch(a, code, b) {
  await makerOwn(a, code);
  const rec = await mutate("mk/" + code, (cur) => ({ ...cur, ...("written" in b ? { written: !!b.written } : {}), ...("locked" in b ? { locked: !!b.locked } : {}) }));
  return { code, written: rec.written, locked: rec.locked };
}
async function makerDelete(a, code) {
  const rec = await makerOwn(a, code);
  if ((await getJ("t/" + code))?.pid) fail(400, "activated");
  await del("mk/" + code);
  await del(rec.k);
}
async function makerList(a) {
  need(a);
  const { blobs } = await S.list({ prefix: `mku/${a.uid}/` });
  const keys = blobs.map((x) => x.key).sort().reverse();
  const stats = { total: keys.length, written: 0, activated: 0 };
  const codes = [];
  for (const k of keys) {
    const code = k.slice(k.lastIndexOf("_") + 1);
    const [rec, t] = await Promise.all([getJ("mk/" + code), getJ("t/" + code)]);
    if (!rec) continue;
    const activated = !!t?.pid;
    if (rec.written) stats.written++;
    if (activated) stats.activated++;
    if (codes.length < 200) codes.push({ code, at: rec.at, written: !!rec.written, locked: !!rec.locked, activated });
  }
  return { stats, codes };
}

/* ---------- events & alerts ---------- */
async function addEvent(hh, pid, d) {
  const at = Date.now();
  const o = { at };
  for (const [k, v] of Object.entries(d)) if (v !== undefined && v !== null && v !== "") o[k] = v;
  await setJ(`h/${hh}/ev/${pid}_${pad(at)}_${rid(5)}`, o);
  if (Math.random() < 0.05) {
    const { blobs } = await S.list({ prefix: `h/${hh}/ev/${pid}_` });
    const keys = blobs.map((b) => b.key).sort();
    for (const k of keys.slice(0, Math.max(0, keys.length - 200))) await del(k);
  }
}
async function notifyOwners(hh, msg, origin) {
  try {
    const h = await getJ("h/" + hh);
    const owners = Object.entries(h?.members || {}).filter(([, m]) => m.role === "owner").map(([uid]) => uid);
    await Promise.race([
      Promise.all(owners.map((uid) => pushToUser(S, uid, msg, origin))),
      sleep(8000),
    ]);
  } catch (e) { console.log("notify failed", String(e)); }
}

/* ---------- what strangers see ---------- */
function ownerContact(p) {
  const s = { ...SHOW_DEFAULT, ...(p.show || {}) };
  const o = {};
  if (s.owner) o.ownerName = p.ownerName || "";
  if (s.phone) Object.assign(o, { phone: p.phone || "", phone2Name: p.phone2Name || "", phone2: p.phone2 || "" });
  if (s.email) o.email = p.email || "";
  if (s.address) o.address = p.address || "";
  return o;
}
function publicPet(p) {
  const s = { ...SHOW_DEFAULT, ...(p.show || {}) };
  const pet = { name: p.name, species: p.species || "", breed: p.breed || "", color: p.color || "", sex: p.sex || "", photo: p.photo || null, ...ownerContact(p) };
  if (s.chip) pet.chip = p.chip || "";
  if (s.medical) Object.assign(pet, { medical: p.medical || "", allergies: p.allergies || "", meds: p.meds || "" });
  if (s.log) pet.last = { meal: p.last?.meal?.at || null, meds: p.last?.meds?.at || null };
  pet.lost = p.lost?.on ? { on: true, since: p.lost.since, msg: p.lost.msg || "", reward: p.lost.reward || "" } : { on: false };
  pet.recovery = p.recovery?.on ? { on: true, since: p.recovery.since } : { on: false };
  return pet;
}
function cleanLoc(l) {
  if (!isObj(l)) return null;
  const lat = Number(l.lat), lng = Number(l.lng), acc = Number(l.acc);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  return { lat: Math.round(lat * 1e5) / 1e5, lng: Math.round(lng * 1e5) / 1e5, acc: Number.isFinite(acc) ? Math.max(0, Math.min(100000, Math.round(acc))) : null };
}
async function tagTarget(code) {
  const idx = await getJ("t/" + code);
  if (!idx?.pid) return null;
  const pet = await getJ(PK(idx.hh, idx.pid));
  return pet ? { ...idx, pet } : null;
}

async function publicTag(a, code) {
  const t = await tagTarget(code);
  if (!t) {
    const mk = a ? await getJ("mk/" + code) : null;
    return mk && mk.uid === a.uid ? { status: "unclaimed", maker: { written: !!mk.written, locked: !!mk.locked } } : { status: "unclaimed" };
  }
  const out = { status: "claimed", pet: publicPet(t.pet) };
  if (a) {
    const h = await getJ("h/" + t.hh);
    const m = h?.members?.[a.uid];
    if (m) out.member = { hh: t.hh, pid: t.pid, role: m.role };
  }
  return out;
}

async function scan(req, ctx, a, code, b) {
  const t = await tagTarget(code);
  if (!t) return { ok: true, skipped: "unclaimed" };
  if (a && (await getJ("h/" + t.hh))?.members?.[a.uid]) return { ok: true, skipped: "member" };
  const loc = cleanLoc(b.loc);
  const lost = !!t.pet.lost?.on;
  const who = sha(clientIp(req, ctx) + code);
  if (loc ? !(await allow("sl:" + who, 6, 3600e3)) : !(await allow("s:" + who, 1, 600e3))) return { ok: true, skipped: "recent" };
  const now = Date.now();
  await mutate(PK(t.hh, t.pid), (cur) => (cur ? { ...cur, lastScan: { at: now }, ...(loc ? { lastLoc: { ...loc, at: now, src: lost ? "lost" : "scan" } } : {}) } : undefined));
  await addEvent(t.hh, t.pid, { type: lost ? "lost_scan" : "scan", loc });
  if (lost || t.pet.recovery?.on || t.pet.alerts?.scan !== false) {
    const name = t.pet.name;
    await notifyOwners(t.hh, {
      title: lost ? `⚠️ ${name}’s tag was just scanned` : `${name}’s tag was scanned`,
      body: loc ? "Their location was logged. Tap to see where." : lost ? "No location shared yet. Tap for details." : "Someone tapped the tag. Tap for details.",
      url: `/pet/${t.hh}/${t.pid}`, tag: `scan-${t.pid}`,
    }, ctx.origin);
  }
  return { ok: true, located: !!loc };
}

async function startReturn(req, ctx, code, b) {
  const t = await tagTarget(code);
  if (!t) fail(404, "missing");
  if (!(await allow("ret:" + sha(clientIp(req, ctx)), 8, 3600e3))) fail(429, "slow");
  const loc = cleanLoc(b.loc);
  const now = Date.now();
  const id = rid(12);
  const rkey = randomBytes(24).toString("base64url");
  await setJ("ret/" + id, { hh: t.hh, pid: t.pid, code, at: now, kh: sha(rkey), loc, finder: null });
  const pet = await mutate(PK(t.hh, t.pid), (cur) => {
    if (!cur) fail(404, "missing");
    return {
      ...cur,
      recovery: { on: true, since: cur.recovery?.on ? cur.recovery.since : now, rid: id, at: now, loc, finder: null, wasLost: !!cur.lost?.on },
      lastScan: { at: now },
      ...(loc ? { lastLoc: { ...loc, at: now, src: "return" } } : {}),
    };
  });
  await addEvent(t.hh, t.pid, { type: "return", loc, rid: id });
  await notifyOwners(t.hh, {
    title: `🐾 Someone found ${pet.name}!`,
    body: `A return has started${loc ? " and their location was logged" : ""}. Tap for details.`,
    url: `/pet/${t.hh}/${t.pid}`, tag: `ret-${t.pid}`,
  }, ctx.origin);
  return { rid: id, rkey, name: pet.name, contact: ownerContact(pet) };
}

async function updateReturn(req, ctx, a, id, b) {
  const r = ID.test(id || "") ? await getJ("ret/" + id) : null;
  if (!r) fail(404, "missing");
  if (!TOKEN.test(b.rkey || "") || !safeEq(sha(b.rkey), r.kh)) fail(403, "forbidden");
  if (!(await allow("retu:" + id, 20, 3600e3))) fail(429, "slow");
  const patch = {};
  const loc = cleanLoc(b.loc);
  if (loc) patch.loc = loc;
  if (b.share) {
    need(a);
    patch.finder = { uid: a.uid, name: a.name, phone: a.phone || "", email: a.email, member: true, msg: txt(b.msg, 500) };
  } else if (isObj(b.guest)) {
    const g = { name: txt(b.guest.name, 60), phone: txt(b.guest.phone, 30), msg: txt(b.guest.msg, 500), member: false };
    if (!g.name && !g.phone) fail(400, "need_contact");
    patch.finder = g;
  }
  if (!Object.keys(patch).length) fail(400, "empty");
  await mutate("ret/" + id, (cur) => ({ ...cur, ...patch }));
  const now = Date.now();
  let pet = await mutate(PK(r.hh, r.pid), (cur) => {
    if (!cur || !cur.recovery?.on || cur.recovery.rid !== id) return undefined;
    return { ...cur, recovery: { ...cur.recovery, ...patch }, ...(loc ? { lastLoc: { ...loc, at: now, src: "return" } } : {}) };
  });
  pet = pet || (await getJ(PK(r.hh, r.pid)));
  if (patch.finder?.member) {
    await mutate("ur/" + a.uid, (cur) => {
      const list = (cur?.list || []).filter((x) => x.rid !== id);
      return { list: [{ rid: id, at: now }, ...list].slice(0, LIMITS.returns) };
    });
  }
  await addEvent(r.hh, r.pid, { type: patch.finder ? "finder" : "return_loc", who: patch.finder?.name, loc });
  if (pet) {
    const f = patch.finder;
    await notifyOwners(r.hh, f ? {
      title: `${f.name || "The finder"} is returning ${pet.name}`,
      body: f.phone ? `Their number: ${f.phone}. Tap for details.` : "Tap to see their details.",
      url: `/pet/${r.hh}/${r.pid}`, tag: `ret-${r.pid}`,
    } : {
      title: `New location for ${pet.name}`, body: "The finder shared where they are. Tap to see it.",
      url: `/pet/${r.hh}/${r.pid}`, tag: `ret-${r.pid}`,
    }, ctx.origin);
  }
  return { ok: true, name: pet?.name || "", contact: pet ? ownerContact(pet) : {} };
}

async function myReturns(a) {
  const list = (await getJ("ur/" + a.uid))?.list || [];
  const out = [];
  for (const x of list.slice(0, 10)) {
    const r = await getJ("ret/" + x.rid);
    if (!r || r.finder?.uid !== a.uid) continue;
    const p = await getJ(PK(r.hh, r.pid));
    if (!p) continue;
    out.push({ rid: x.rid, at: r.at, name: p.name, species: p.species || "Dog", photo: p.photo || null, active: !!(p.recovery?.on && p.recovery.rid === x.rid), contact: ownerContact(p) });
  }
  return out;
}

async function meData(a) {
  const u = (await getJ("u/" + a.uid)) || a;
  const homes = [], pets = [];
  for (const hh of u.homes || []) {
    const h = await getJ("h/" + hh);
    const m = h?.members?.[a.uid];
    if (!m) continue;
    homes.push({ hh, role: m.role, mine: h.by === a.uid });
    for (const p of await listDocs(`h/${hh}/pets/`)) pets.push({ hh, role: m.role, ...petSummary(p) });
  }
  return { user: publicUser(u), homes, pets, returns: await myReturns(a) };
}

/* ---------- phone alerts ---------- */
async function subscribe(a, b) {
  need(a);
  if (!validSubscription(b)) fail(400, "bad_subscription");
  const id = sha(b.endpoint).slice(0, 20);
  await mutate("push/" + a.uid, (cur) => {
    const subs = { ...(cur?.subs || {}), [id]: { endpoint: b.endpoint, p256dh: b.keys.p256dh, auth: b.keys.auth, at: Date.now() } };
    const ids = Object.keys(subs).sort((x, y) => subs[x].at - subs[y].at);
    while (ids.length > LIMITS.subs) delete subs[ids.shift()];
    return { subs };
  });
  return { ok: true };
}
async function unsubscribe(a, b) {
  need(a);
  const id = sha(String(b.endpoint || "")).slice(0, 20);
  await mutate("push/" + a.uid, (cur) => {
    if (!cur?.subs?.[id]) return undefined;
    const subs = { ...cur.subs };
    delete subs[id];
    return { subs };
  });
  return { ok: true };
}

/* ---------- router ---------- */
export async function handle(req, ctx, store) {
  S = store;
  try {
    const url = new URL(req.url);
    ctx = { ...ctx, origin: url.origin };
    const parts = url.pathname.replace(/^\/api\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
    const m = req.method;
    const body = m === "POST" || m === "PUT" || m === "PATCH" ? await readBody(req) : {};
    const a = await auth(req);
    const [r0, r1, r2, r3, r4, r5] = parts;

    if (r0 === "auth") {
      if (r1 === "signup" && m === "POST") return json(await signup(req, ctx, body));
      if (r1 === "login" && m === "POST") return json(await login(req, ctx, body));
      if (r1 === "logout" && m === "POST") { if (a) await logout(a); return json({ ok: true }); }
    }
    if (r0 === "me") {
      if (!r1 && m === "GET") return json(await meData(need(a)));
      if (!r1 && m === "PATCH") return json({ user: await patchMe(need(a), body) });
      if (r1 === "password" && m === "POST") { await changePassword(need(a), body); return json({ ok: true }); }
    }
    if (r0 === "pets") {
      if (!r1 && m === "POST") return json(await createPet(a, body));
      if (r1 && r2 && !r3) {
        if (m === "GET") return json(await petDetail(a, r1, r2, url));
        if (m === "PATCH") return json({ pet: await patchPet(a, r1, r2, body) });
        if (m === "DELETE") { await deletePet(a, r1, r2); return json({ ok: true }); }
      }
      if (r3 === "status" && m === "POST") { await setStatus(a, r1, r2, body); return json({ ok: true }); }
      if (r3 === "walk" && m === "POST") return json(await walk(a, r1, r2, body));
      if (r3 === "log" && m === "POST" && !r4) return json({ entry: await addLog(a, r1, r2, body) });
      if (r3 === "log" && m === "DELETE" && r4 && r5) { await deleteLog(a, r1, r2, r4, r5); return json({ ok: true }); }
    }
    if (r0 === "tags" && CODE.test(r1 || "") && !r2) {
      if (m === "PUT") return json({ tag: await linkTag(need(a), r1, body) });
      if (m === "PATCH") return json({ tag: await patchTag(need(a), r1, body) });
      if (m === "DELETE") { await unlinkTag(need(a), r1); return json({ ok: true }); }
    }
    if (r0 === "homes" && r1) {
      if (r2 === "invites" && m === "POST") return json(await createInvite(a, r1, body));
      if (r2 === "members" && r3 && m === "DELETE") { await removeMember(a, r1, r3); return json({ ok: true }); }
    }
    if (r0 === "invites" && r1) {
      if (!r2 && m === "GET") return json(await readInvite(r1));
      if (r2 === "accept" && m === "POST") return json(await acceptInvite(a, r1));
    }
    if (r0 === "maker" && r1 === "codes") {
      if (!r2 && m === "GET") return json(await makerList(a));
      if (!r2 && m === "POST") return json(await makerCreate(a, body));
      if (r2 && m === "PATCH") return json(await makerPatch(a, r2, body));
      if (r2 && m === "DELETE") { await makerDelete(a, r2); return json({ ok: true }); }
    }
    if (r0 === "returns" && !r1 && m === "GET") return json({ returns: await myReturns(need(a)) });
    if (r0 === "push") {
      if (r1 === "key" && m === "GET") return json({ key: (await vapidKeys(S)).pub });
      if (r1 === "subscribe" && m === "POST") return json(await subscribe(a, body));
      if (r1 === "unsubscribe" && m === "POST") return json(await unsubscribe(a, body));
      if (r1 === "test" && m === "POST") {
        need(a);
        if (!(await allow("pt:" + a.uid, 10, 3600e3))) fail(429, "slow");
        return json(await pushToUser(S, a.uid, { title: "Paw 360 alerts are on", body: "This is how you’ll hear about tag scans and returns.", url: "/", tag: "test" }, ctx.origin));
      }
    }
    if (r0 === "public") {
      if (r1 === "tag" && CODE.test(r2 || "")) {
        if (m === "GET" && !r3) return json(await publicTag(a, r2));
        if (m === "POST" && r3 === "scan") return json(await scan(req, ctx, a, r2, body));
        if (m === "POST" && r3 === "return") return json(await startReturn(req, ctx, r2, body));
      }
      if (r1 === "return" && r2 && m === "POST" && !r3) return json(await updateReturn(req, ctx, a, r2, body));
    }
    fail(404, "not_found");
  } catch (e) {
    if (e instanceof HttpError) return json({ error: e.code }, e.status);
    console.error(e);
    return json({ error: "server" }, 500);
  }
}
