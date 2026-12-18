'use strict';
/* Paw 360 web app: setup wizard, public tag page (lost / recovery / return), Owner | Caretaker swipe view. */
const PAW = '<svg class="lp" viewBox="0 0 376 348" aria-hidden="true"><path fill="#3dd0fe" fill-rule="evenodd" d="M214 346C198 343 187 335 178 321C171 311 166 299 157 272C140 222 138 213 139 195C140 182 142 173 148 163C160 139 183 126 234 113C261 107 267 106 288 106C304 106 306 106 315 108C344 116 364 135 372 162C376 174 376 188 373 198C371 205 364 218 363 218C363 218 360 213 357 206C344 177 324 155 302 145C287 137 274 135 259 138C248 139 245 141 230 149C202 165 186 184 176 212C170 228 171 243 181 264C182 268 185 275 186 279C187 288 190 291 194 287C197 284 196 277 192 267C180 237 179 226 189 205C200 181 227 158 252 150C260 147 262 147 272 147C282 148 285 148 292 151C314 160 332 178 346 206C349 213 353 220 354 223L356 228L350 234C347 237 344 240 344 240C344 240 342 236 340 232C337 222 329 205 323 196C314 182 299 171 285 167C269 162 251 167 238 180C226 192 222 203 222 222C222 236 223 242 230 257C236 271 238 277 238 287C238 300 234 312 226 320C220 326 220 328 223 330C226 333 228 332 234 325C250 308 252 279 239 254C229 233 228 212 238 196C244 185 258 176 270 175C295 173 318 197 332 239L336 250L330 256C327 260 324 263 324 263C324 263 322 258 320 252C316 237 308 220 304 213C299 206 292 200 286 197C280 194 270 194 264 197C255 202 250 208 248 219C246 228 248 237 254 251C262 268 263 274 263 288C263 307 259 321 250 337C245 343 245 344 240 345C232 348 222 348 214 346ZM267 324C272 309 272 304 272 288C272 270 271 265 263 248C258 237 257 231 257 224C258 214 263 208 271 205C280 203 289 208 296 219C301 227 312 255 314 266C314 268 314 270 315 271C315 273 302 289 300 289C300 289 299 285 299 280C298 265 292 246 285 231C283 228 282 226 280 226C274 226 272 230 277 239C287 262 289 269 289 288L289 302L278 314C272 320 267 325 267 324ZM93 320C80 316 69 307 64 295C61 289 60 288 61 280C61 268 65 259 76 252C84 247 92 245 102 245C113 246 121 248 129 255C147 268 151 292 138 309C134 314 129 318 121 320C114 323 101 323 93 320ZM216 304C223 293 224 280 217 265C208 242 208 241 207 223C207 201 207 201 206 201C206 201 204 203 202 206C198 211 196 222 197 232C198 242 200 247 206 263C212 275 212 277 212 284C212 291 211 295 206 301C202 305 202 308 205 310C208 313 211 311 216 304ZM56 238C40 234 28 228 16 218C10 212 8 209 5 202C1 194 0 194 0 183C0 173 1 172 4 166C14 144 45 136 75 147C100 157 122 180 123 201C124 217 114 229 94 236C84 239 66 240 56 238ZM163 209C163 208 164 204 165 200C166 195 168 189 169 186C172 178 180 167 185 161C190 156 191 153 188 151C186 149 182 151 176 157C168 165 162 176 158 186C155 196 154 206 156 208C158 210 162 210 163 209ZM106 146C91 142 80 135 70 125C60 113 55 102 56 89C58 66 78 51 103 54C123 56 141 68 153 86C159 95 162 104 162 114C162 126 157 134 148 141C138 148 120 150 106 146ZM209 104C187 101 165 82 157 59C150 34 157 13 177 3C188 -2 202 -1 216 6C237 17 254 42 254 64C254 90 235 108 209 104Z"/></svg>', WORD = '<svg class="lw" viewBox="5.3 -73 656.5 75.8" aria-hidden="true"><path fill="currentColor" transform="translate(5.261 -73.274) scale(0.53556)" d="M8 139C1 134 1 135 1 86C1 39 1 38 6 28C10 21 19 12 26 8C38 2 43 2 84 2C117 3 120 3 126 5C145 11 158 25 160 42C164 65 149 86 125 92C120 94 113 94 88 94C59 94 56 94 53 92C47 88 45 79 50 72C54 66 57 66 87 66C112 66 115 66 119 64C132 58 132 40 119 34C115 32 113 32 82 32C46 32 45 32 39 39C33 45 33 45 33 89C32 128 32 130 30 133C27 138 23 141 16 141C13 141 10 140 8 139Z"/><path fill="currentColor" stroke="currentColor" stroke-width="4.4" stroke-linejoin="round" d="M187.59 0H177.59V-20H121.69V-30H177.59V-60H141.69Q134.89 -60 129.19 -56.65Q123.49 -53.3 120.14 -47.6Q116.79 -41.9 116.79 -35V0H106.79V-35Q106.79 -42.2 109.49 -48.55Q112.19 -54.9 116.99 -59.75Q121.79 -64.6 128.14 -67.3Q134.49 -70 141.69 -70H187.59ZM301.58 -25.2Q301.58 -18.3 298.18 -12.55Q294.78 -6.8 289.08 -3.4Q283.38 0 276.38 0Q270.18 0 264.88 -2.7Q259.58 -5.4 256.08 -10Q252.68 -5.4 247.38 -2.7Q242.08 0 235.88 0Q228.98 0 223.23 -3.4Q217.48 -6.8 214.08 -12.55Q210.68 -18.3 210.68 -25.2V-70H220.68V-25.2Q220.68 -21 222.73 -17.55Q224.78 -14.1 228.23 -12.05Q231.68 -10 235.88 -10Q239.98 -10 243.38 -11.95Q246.78 -13.9 248.83 -17.2Q250.88 -20.5 251.08 -24.5V-70H261.18V-25.2Q261.18 -21 263.23 -17.55Q265.28 -14.1 268.73 -12.05Q272.18 -10 276.38 -10Q280.58 -10 284.03 -12.05Q287.48 -14.1 289.53 -17.55Q291.58 -21 291.58 -25.2V-70H301.58Z"/><g fill="#3dd0fe" stroke="#3dd0fe" transform="translate(548.7 -35) skewX(-12) translate(-548.7 35)"><path stroke-width="4.4" stroke-linejoin="round" d="M430.7 -50Q430.7 -45.5 428.85 -41.6Q427 -37.7 423.8 -35Q427 -32.2 428.85 -28.3Q430.7 -24.4 430.7 -20Q430.7 -14.5 428 -9.95Q425.3 -5.4 420.75 -2.7Q416.2 0 410.7 0H365.7V-10H410.7Q414.8 -10 417.75 -12.95Q420.7 -15.9 420.7 -20Q420.7 -24.1 417.75 -27.05Q414.8 -30 410.7 -30H378.3V-40H410.7Q414.8 -40 417.75 -42.95Q420.7 -45.9 420.7 -50Q420.7 -54.1 417.75 -57.05Q414.8 -60 410.7 -60H365.7V-70H410.7Q416.2 -70 420.75 -67.3Q425.3 -64.6 428 -60.05Q430.7 -55.5 430.7 -50ZM519.8 -22.5Q519.8 -16.3 516.75 -11.2Q513.7 -6.1 508.6 -3.05Q503.5 0 497.3 0H472.3Q466.1 0 461 -3.05Q455.9 -6.1 452.85 -11.2Q449.8 -16.3 449.8 -22.5V-47.5Q449.8 -53.7 452.85 -58.8Q455.9 -63.9 461 -66.95Q466.1 -70 472.3 -70H514.8V-60H472.3Q468.9 -60 466.05 -58.3Q463.2 -56.6 461.5 -53.8Q459.8 -51 459.8 -47.5V-22.5Q459.8 -19.1 461.5 -16.25Q463.2 -13.4 466.05 -11.7Q468.9 -10 472.3 -10H497.3Q500.8 -10 503.6 -11.7Q506.4 -13.4 508.1 -16.25Q509.8 -19.1 509.8 -22.5Q509.8 -26 508.1 -28.8Q506.4 -31.6 503.6 -33.3Q500.8 -35 497.3 -35H464.8V-45H497.3Q503.5 -45 508.6 -41.95Q513.7 -38.9 516.75 -33.8Q519.8 -28.7 519.8 -22.5ZM615.9 -35Q615.9 -27.7 613.6 -21.35Q611.3 -15 607.05 -10.2Q602.8 -5.4 596.85 -2.7Q590.9 0 583.7 0H567.4Q560.1 0 554.2 -2.7Q548.3 -5.4 544.05 -10.2Q539.8 -15 537.5 -21.35Q535.2 -27.7 535.2 -35Q535.2 -42.2 537.5 -48.55Q539.8 -54.9 544.05 -59.75Q548.3 -64.6 554.2 -67.3Q560.1 -70 567.4 -70H583.7Q590.9 -70 596.85 -67.3Q602.8 -64.6 607.05 -59.75Q611.3 -54.9 613.6 -48.55Q615.9 -42.2 615.9 -35ZM605.9 -35Q605.9 -41.9 603.25 -47.6Q600.6 -53.3 595.6 -56.65Q590.6 -60 583.7 -60H567.4Q560.5 -60 555.55 -56.65Q550.6 -53.3 547.9 -47.6Q545.2 -41.9 545.2 -35Q545.2 -28.1 547.9 -22.45Q550.6 -16.8 555.55 -13.4Q560.5 -10 567.4 -10H583.7Q590.6 -10 595.6 -13.4Q600.6 -16.8 603.25 -22.45Q605.9 -28.1 605.9 -35Z"/><circle cx="642.6" cy="-56" r="9.75" fill="none" stroke-width="8.5"/></g></svg>', TAGL = '<svg class="lt" viewBox="0 0 1087 65" role="img" aria-label="Your Pet. Their Identity."><path fill="#3dd0fe" fill-rule="evenodd" d="M1024 64C1023 64 1023 62 1024 61C1024 59 1025 58 1027 58C1030 58 1031 57 1032 54C1035 50 1035 52 1026 29L1020 16L1024 16L1029 16L1033 27C1035 33 1038 39 1038 39C1038 40 1040 35 1043 28L1047 16L1052 16L1056 16L1054 21C1053 24 1049 34 1046 42C1039 59 1038 62 1034 64C1031 65 1024 66 1024 64ZM61 49C48 43 48 24 60 17C71 11 84 17 87 28C89 36 86 45 78 49C73 52 67 52 61 49ZM115 50C110 47 109 44 108 30L108 16L112 16L116 16L116 29C116 43 117 44 124 44C129 44 130 41 131 28L132 16L135 16L138 16L139 33L139 50L135 50C131 50 131 50 131 48C132 46 132 46 129 48C125 51 118 52 115 50ZM288 49C282 46 279 40 279 33C279 23 285 16 295 15C305 15 312 21 312 30L312 35L300 35C291 35 287 35 287 36C287 38 289 41 291 43C294 45 300 44 303 42L306 40L308 42C312 45 311 46 304 49C299 52 293 52 288 49ZM344 50C338 48 338 46 337 33C337 22 337 22 334 22C332 22 332 22 332 18C332 15 332 15 334 15C336 15 337 14 337 12C337 11 337 10 337 9C338 8 340 6 343 6C345 6 345 6 345 10L345 15L350 15C354 15 354 15 354 18C354 22 354 22 350 22L345 22L345 31C345 42 346 45 351 44C354 43 354 43 354 46C355 48 355 50 355 50C354 51 345 51 344 50ZM378 49C374 45 378 39 383 41C385 42 386 42 386 43C386 43 386 44 387 45C387 47 384 51 381 51C380 51 379 50 378 49ZM552 50C542 45 538 32 544 22C548 15 560 13 567 17C572 21 574 24 575 30L575 35L563 35C551 35 550 35 550 37C550 38 551 40 552 42C556 45 562 45 566 42C568 40 569 40 571 42C573 44 573 44 572 46C568 50 558 52 552 50ZM742 50C734 46 730 31 736 22C740 15 750 13 757 17L760 19L760 10L760 0L764 0L768 0L768 25L768 50L765 50C762 50 761 50 761 48L760 46L758 48C754 51 747 52 742 50ZM800 49C788 43 788 24 800 17C811 11 824 18 824 30L824 34L812 35C799 35 799 35 800 37C801 44 809 46 816 42L819 40L821 42L823 45L821 47C816 51 807 52 800 49ZM912 50C907 48 906 46 906 34L906 22L903 22C900 22 900 21 900 18C900 15 900 15 903 15C906 15 906 15 906 11C906 7 907 6 911 6C913 6 913 7 913 10L913 15L918 15C922 15 922 15 922 18C922 22 922 22 918 22L914 22L914 32C914 43 914 44 919 44C922 43 923 44 923 48C923 51 916 52 912 50ZM988 50C984 48 983 46 982 34C982 22 982 22 979 22C977 22 977 22 977 19C977 16 978 15 980 15C983 15 983 14 983 11C983 7 983 7 987 6C990 5 990 5 990 10L990 16L994 16C998 16 998 16 999 19C999 22 999 22 995 22L990 22L990 32C990 42 991 45 996 44C998 43 999 44 999 46C1000 47 1000 49 999 49C998 51 991 51 988 50ZM1078 49C1075 46 1076 43 1078 41C1084 38 1090 45 1085 49C1082 52 1080 52 1078 49ZM16 40L16 30L10 20C6 14 2 8 2 6L0 3L5 3L10 3L15 12C18 17 20 22 21 22C21 22 24 18 27 12C30 7 32 3 33 2C33 2 35 2 37 3L41 3L39 6C38 8 35 14 31 20L25 30L25 40L25 50L20 50L16 50L16 40ZM162 33L162 15L166 15C168 15 169 16 169 18L169 20L172 18C174 16 176 15 178 15C181 16 182 16 182 19C182 22 181 22 178 22C175 23 173 23 172 25C170 28 168 38 170 45L170 50L166 50L162 50L162 33ZM227 26L227 2L239 3C253 3 256 5 259 10C261 16 262 19 259 24C257 30 252 32 243 33L235 33L235 42L235 50L231 50L227 50L227 26ZM448 30L448 10L441 10L434 10L434 6L434 3L453 2L471 2L471 6L471 10L464 10L457 10L457 30L457 50L452 50L448 50L448 30ZM489 25L490 0L493 0L497 0L497 8C498 12 498 16 497 17C497 20 498 20 501 17C505 14 512 14 516 18L520 21L520 35L520 50L516 50L512 50L512 38C512 24 511 22 506 22C499 22 497 26 497 40L497 50L493 50L489 50L489 25ZM597 33L597 16L601 16L605 16L605 33L605 50L601 50L597 50L597 33ZM630 33L630 15L634 15C636 16 638 16 638 17C638 19 638 19 641 17C642 16 645 15 647 15C650 15 650 15 650 19C650 22 650 23 647 22C645 22 643 22 641 25C638 28 638 28 638 39L638 50L634 50L630 50L630 33ZM701 26L702 2L705 3C707 3 709 3 709 3C709 4 709 14 709 27L710 50L705 50L701 50L701 26ZM848 32C848 17 848 15 850 15C850 16 852 16 853 16C854 16 855 17 855 18C855 20 855 20 858 18C860 16 862 15 866 15C876 15 879 20 879 38L879 50L875 50L871 50L871 37C870 23 870 22 863 22C857 22 856 24 856 38L855 50L851 50L848 50L848 32ZM946 33L946 16L950 16L954 16L954 33L954 50L950 50L946 50L946 33ZM76 42C84 35 79 22 70 22C63 22 60 26 60 33C60 37 60 39 63 41C67 45 72 45 76 42ZM757 41C760 39 760 37 760 34C760 28 758 24 756 23C753 22 748 22 745 24C744 24 743 27 742 29C738 40 749 49 757 41ZM300 29C304 29 304 29 304 27C304 26 302 24 301 23C298 21 297 21 294 22C292 22 290 24 289 25C286 30 286 30 300 29ZM567 28C567 26 561 21 559 21C555 21 552 23 550 26C550 27 549 29 550 29C550 30 567 29 567 28ZM817 28C817 26 811 21 809 21C805 21 802 23 800 26L799 29L808 29C814 29 817 29 817 28ZM251 23C254 19 254 16 250 12C248 10 247 10 242 10L235 10L235 17C235 21 235 25 236 25C236 26 239 26 242 26C247 25 249 25 251 23ZM598 8C595 6 596 3 598 2C601 0 602 0 604 2C607 4 606 8 604 9C601 10 599 10 598 8ZM947 9C944 7 945 3 948 1C950 0 950 0 952 1C956 3 956 6 953 8C951 10 949 10 947 9Z"/></svg>';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = (n) => `<i class="fa-solid fa-${n}" aria-hidden="true"></i>`;
const app = () => $('#app');
const store = (s) => ({
  get(k) { try { return JSON.parse(s.getItem(k)); } catch { return null; } },
  set(k, v) { try { v == null ? s.removeItem(k) : s.setItem(k, JSON.stringify(v)); } catch {} },
});
const LS = store(localStorage), SS = store(sessionStorage);
const st = { me: null, seq: 0, timers: [], push: 'off', tagset: {}, pub: null, pet: null, day: null };
const tok = () => LS.get('pp_tok');
const setTok = (t) => LS.set('pp_tok', t);
const mark = () => { const n = ++st.seq; return () => n === st.seq; };
const ALPHA = 'abcdefghjkmnpqrstuvwxyz23456789';
const rnd = (n) => [...crypto.getRandomValues(new Uint8Array(n))].map((b) => ALPHA[b % ALPHA.length]).join('');
const SHOWKEYS = [['owner', 'Owner’s name'], ['phone', 'Phone numbers'], ['email', 'Email'], ['address', 'Address'], ['chip', 'Microchip ID'], ['medical', 'Medical conditions, allergies & meds'], ['log', 'Last meal & last meds times']];
const LT = { meal: { l: 'Meal', i: 'bowl-food' }, meds: { l: 'Meds', i: 'pills' }, walk: { l: 'Walk', i: 'shoe-prints' }, water: { l: 'Water', i: 'droplet' }, potty: { l: 'Potty', i: 'poo' }, treat: { l: 'Treat', i: 'bone' }, groom: { l: 'Groom', i: 'scissors' }, note: { l: 'Note', i: 'pen' } };

const ERR = {
  email_taken: 'That email already has a Paw 360 account. Log in instead.',
  wrong_login: 'Email or password is incorrect.',
  weak_password: 'Use a password with at least 8 characters.',
  bad_email: 'Enter a valid email address.',
  need_name: 'Enter a name.',
  need_dog: 'Enter your pet’s name.',
  slow: 'Too many tries. Wait a few minutes and try again.',
  taken: 'This tag is already linked to someone else’s Paw 360 account.',
  owner_only: 'Only an owner can do that.',
  expired: 'This invite link has expired or was already used. Ask the owner for a new one.',
  last_owner: 'Every pet needs at least one owner.',
  limit: 'You’ve reached the limit for this.',
  need_contact: 'Add your name or phone number so the owner can reach you.',
  wrong_password: 'Your current password is incorrect.',
  forbidden: 'You don’t have access to that.',
  missing: 'That couldn’t be found. It may have been removed.',
  auth: 'Please log in again.',
  bad_subscription: 'This browser’s alert setup isn’t supported.',
  push_denied: 'Alerts weren’t allowed. You can turn them on later in your browser settings.',
  offline: 'You’re offline. Check your connection and try again.',
  no_walk: 'That walk already ended.',
  activated: 'A customer already set up this tag, so it can’t be removed.',
};
const errMsg = (e) => ERR[e?.code] || (e?.code === 'server' ? 'Something went wrong on our end. Try again.' : 'Something went wrong. Try again.');

async function api(method, path, body) {
  let r;
  try {
    r = await fetch(path, {
      method,
      cache: 'no-store',
      headers: { ...(body !== undefined ? { 'content-type': 'application/json' } : {}), ...(tok() ? { authorization: 'Bearer ' + tok() } : {}) },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch { throw Object.assign(new Error('offline'), { code: 'offline' }); }
  let d = {};
  try { d = await r.json(); } catch {}
  if (!r.ok) {
    const e = Object.assign(new Error(d.error || String(r.status)), { code: d.error || 'server', status: r.status });
    if (r.status === 401 && e.code === 'auth') { setTok(null); st.me = null; }
    throw e;
  }
  return d;
}

/* ---------- small helpers ---------- */
const clock = (t) => new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
function ago(t) {
  if (!t) return '';
  const s = (Date.now() - t) / 1000;
  if (s < 45) return 'just now';
  if (s < 3600) return Math.round(s / 60) + ' min ago';
  if (s < 6 * 3600) { const h = Math.floor(s / 3600), m = Math.round((s % 3600) / 60); return `${h} h${m ? ' ' + m + ' min' : ''} ago`; }
  const d = new Date(t), n = new Date(), y = new Date();
  y.setDate(n.getDate() - 1);
  if (d.toDateString() === n.toDateString()) return 'today ' + clock(t);
  if (d.toDateString() === y.toDateString()) return 'yesterday ' + clock(t);
  return d.toLocaleDateString([], { month: 'short', day: 'numeric' }) + ', ' + clock(t);
}
function agoShort(t) {
  const s = (Date.now() - t) / 1000;
  if (s < 60) return 'Now';
  if (s < 3600) return Math.round(s / 60) + 'm ago';
  if (s < 86400) return Math.floor(s / 3600) + 'h ago';
  return Math.floor(s / 86400) + 'd ago';
}
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayLabel = (k) => { const t = dayKey(), y = new Date(); y.setDate(y.getDate() - 1); return k === t ? 'Today' : k === dayKey(y) ? 'Yesterday' : new Date(k + 'T12:00').toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' }); };
const mins = (ms) => { const m = Math.max(1, Math.round(ms / 60000)); return m < 60 ? m + ' min' : `${Math.floor(m / 60)} h ${m % 60} min`; };
const mapUrl = (l) => `https://www.google.com/maps/search/?api=1&query=${l.lat},${l.lng}`;
const tel = (p) => 'tel:' + String(p).replace(/[^\d+]/g, '');
const sms = (p) => 'sms:' + String(p).replace(/[^\d+]/g, '');
const first = (s) => String(s || '').trim().split(/\s+/)[0];
const tagUrl = (code) => `${location.origin}/t/${code}`;
const safeNext = (n) => (n && /^\/(?!\/)[\w\-/?=&.%]*$/.test(n) ? n : null);
const kind = (p) => (String(p?.species || '').toLowerCase() === 'cat' ? 'cat' : 'dog');
const avatar = (p, size = 'm') => (p?.photo ? `<img class="av ${size}" src="${esc(p.photo)}" alt="">` : `<span class="av ${size}">${ic(p ? kind(p) : 'paw')}</span>`);
const speciesPick = (sp) => `<div class="field"><span>Type of pet</span><div class="types" role="radiogroup" aria-label="Type of pet">
  <label class="type"><input type="radio" name="species" value="Dog" ${String(sp).toLowerCase() !== 'cat' ? 'checked' : ''}>${ic('dog')}<b>Dog</b></label>
  <label class="type"><input type="radio" name="species" value="Cat" ${String(sp).toLowerCase() === 'cat' ? 'checked' : ''}>${ic('cat')}<b>Cat</b></label></div></div>`;
function statusChip(p) {
  if (p.recovery?.on) return `<span class="chip amb">${ic('life-ring')} Return in progress</span>`;
  if (p.lost?.on) return `<span class="chip red">${ic('triangle-exclamation')} Lost</span>`;
  return `<span class="chip ok">${ic('house')} Home</span>`;
}
const loadingHTML = () => `<div class="loading" role="status"><span class="spin"></span><span class="sr">Loading</span></div>`;
const kvRow = (k, v) => (v ? `<div><span class="k">${k}</span><span class="v">${v}</span></div>` : '');
const phoneLink = (p) => `<a href="${tel(p)}">${esc(p)}</a>`;

function toast(msg, undo) {
  $('#toast')?.remove();
  const t = document.createElement('div');
  t.id = 'toast';
  t.setAttribute('role', 'status');
  t.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button type="button">Undo</button>' : ''}`;
  document.body.appendChild(t);
  if (undo) t.querySelector('button').onclick = async () => { t.remove(); try { await undo(); } catch (e) { toast(errMsg(e)); } };
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.remove(), undo ? 6500 : 3800);
}
function openSheet(html) {
  closeSheet();
  const s = document.createElement('div');
  s.className = 'scrim';
  s.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" tabindex="-1">${html}</div>`;
  s.addEventListener('click', (e) => { if (e.target === s) closeSheet(); });
  document.body.appendChild(s);
  document.body.style.overflow = 'hidden';
  setTimeout(() => s.firstChild.focus({ preventScroll: true }), 30);
}
function closeSheet() { $('.scrim')?.remove(); document.body.style.overflow = ''; }
const sheetHead = (t) => `<div class="sh"><h2>${t}</h2><button type="button" class="x" data-act="close" aria-label="Close">${ic('xmark')}</button></div>`;

function getLoc(timeout = 12000) {
  return new Promise((res) => {
    if (!('geolocation' in navigator)) return res({ err: 'unsupported' });
    let done = false;
    const end = (v) => { if (!done) { done = true; res(v); } };
    setTimeout(() => end({ err: 'timeout' }), timeout + 1500);
    navigator.geolocation.getCurrentPosition(
      (p) => end({ loc: { lat: p.coords.latitude, lng: p.coords.longitude, acc: Math.round(p.coords.accuracy) } }),
      (e) => end({ err: e.code === 1 ? 'denied' : 'unavailable' }),
      { enableHighAccuracy: true, timeout, maximumAge: 60000 },
    );
  });
}
function resizePhoto(file) {
  return new Promise((res, rej) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, 560 / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      let q = 0.82, d = c.toDataURL('image/jpeg', q);
      while (d.length > 190000 && q > 0.4) { q -= 0.12; d = c.toDataURL('image/jpeg', q); }
      res(d);
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('photo')); };
    img.src = url;
  });
}
let qrP;
const loadQR = () => (qrP ||= new Promise((res, rej) => {
  const s = document.createElement('script');
  s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';
  s.onload = res;
  s.onerror = () => { qrP = null; rej(new Error('qr')); };
  document.head.appendChild(s);
}));
async function share(title, text, url) {
  if (navigator.share) { try { await navigator.share({ title, text, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  await navigator.clipboard.writeText(url ? `${text}\n${url}` : text);
  toast('Copied');
}

/* ---------- phone alerts (Web Push) ---------- */
const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const b64uBytes = (s) => { const b = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)); return Uint8Array.from(b, (c) => c.charCodeAt(0)); };
async function pushStatus() {
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return isIOS() && !standalone() ? 'ios-install' : 'unsupported';
  if (Notification.permission === 'denied') return 'denied';
  try {
    const reg = await navigator.serviceWorker.getRegistration('/');
    return (reg && (await reg.pushManager.getSubscription())) ? 'on' : 'off';
  } catch { return 'off'; }
}
async function enablePush() {
  // Safari wants subscribe() to run straight from the tap, so the worker and key are prepared ahead of time.
  const reg = st.swReg || (await navigator.serviceWorker.register('/sw.js'));
  const key = st.vapid || (await api('GET', '/api/push/key')).key;
  let sub;
  try {
    sub = (await reg.pushManager.getSubscription()) || (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uBytes(key) }));
  } catch (e) {
    st.push = await pushStatus();
    throw { code: Notification.permission === 'denied' ? 'push_denied' : 'bad_subscription' };
  }
  await api('POST', '/api/push/subscribe', sub.toJSON());
  st.push = 'on';
}
async function disablePush() {
  const reg = await navigator.serviceWorker?.getRegistration('/');
  const sub = reg && (await reg.pushManager.getSubscription());
  if (sub) { await api('POST', '/api/push/unsubscribe', { endpoint: sub.endpoint }).catch(() => {}); await sub.unsubscribe().catch(() => {}); }
  st.push = await pushStatus();
}
async function syncPush() {
  if (!tok() || !('serviceWorker' in navigator)) return;
  try {
    if (!st.vapid) st.vapid = (await api('GET', '/api/push/key')).key;
    const reg = await navigator.serviceWorker.getRegistration('/');
    const sub = reg && (await reg.pushManager.getSubscription());
    if (sub) await api('POST', '/api/push/subscribe', sub.toJSON());
  } catch {}
}
function alertsBlock(compact) {
  const s = st.push;
  if (s === 'on') return compact ? '' : `<div class="note ok">${ic('bell')} Alerts are on for this phone.</div><div class="btns"><button class="btn sec" data-act="pushtest">Send a test alert</button><button class="btn ghost" data-act="pushoff">Turn off</button></div>`;
  const head = `<div class="row"><span class="icb">${ic('bell')}</span><div class="grow"><b>Get alerts on this phone</b><div class="small mut">Know the moment the tag is scanned or someone starts a return.</div></div></div>`;
  if (s === 'ios-install') return `${head}<div class="note small">On iPhone, alerts work once Paw 360 is on your Home Screen: tap <b>Share</b> ${ic('arrow-up-from-bracket')}, choose <b>Add to Home Screen</b>, open Paw 360 from there and log in, then turn alerts on.</div>`;
  if (s === 'denied') return `${head}<div class="note amb small">Alerts are blocked for this site. Allow notifications for Paw 360 in your browser or phone settings, then come back.</div>`;
  if (s === 'unsupported') return `${head}<div class="note small">This browser can’t show alerts. Try Chrome on Android, or Safari on iPhone after adding Paw 360 to your Home Screen.</div>`;
  return `${head}<button class="btn full" data-act="pushon">${ic('bell')} Turn on alerts</button>`;
}

/* ---------- header & routing ---------- */
function header() {
  const u = st.me?.user;
  $('#hdr').innerHTML = `<div class="wrap top"><a class="brand" href="/" data-go="/" data-stay="1" aria-label="Paw 360 home">${PAW}${WORD}</a>${u
    ? `<a class="me" href="/account" data-go="/account" aria-label="Your account"><span class="ini">${esc(u.name.slice(0, 1).toUpperCase())}</span><span>${esc(first(u.name))}</span></a>`
    : `<a class="linkbtn" href="/login" data-go="/login">Log in</a>`}</div>`;
}
async function loadMe() {
  if (!tok()) { st.me = null; return null; }
  try { st.me = await api('GET', '/api/me'); } catch (e) { if (e.status === 401) st.me = null; else if (!st.me) throw e; }
  return st.me;
}
function go(path, { replace = false, state = {} } = {}) {
  history[replace ? 'replaceState' : 'pushState'](state, '', path);
  return route();
}
async function route() {
  st.timers.forEach(clearInterval);
  st.timers = [];
  st.ro?.disconnect();
  st.pet = null;
  closeSheet();
  const alive = mark();
  const p = location.pathname, q = new URLSearchParams(location.search);
  let m;
  app().innerHTML = loadingHTML();
  window.scrollTo(0, 0);
  try {
    if (tok()) await loadMe();
    if (!alive()) return;
    header();
    if (p === '/' || p === '/index.html') return await viewHome();
    if (p === '/login' || p === '/signup') return viewAuth(p.slice(1), q);
    if (p === '/setup') return await viewSetup(q);
    if (p === '/account') return viewAccount();
    if (p === '/maker') return await viewMaker();
    if (p === '/maker/print') return await viewMakerPrint();
    if ((m = p.match(/^\/t\/([a-z0-9]{4,24})\/?$/))) return await viewTag(m[1], q.has('preview'));
    if ((m = p.match(/^\/join\/([A-Za-z0-9_-]{20,100})\/?$/))) return await viewJoin(m[1]);
    if ((m = p.match(/^\/pet\/([A-Za-z0-9_-]+)\/([A-Za-z0-9_-]+)\/edit\/?$/))) return await viewEdit(m[1], m[2], q.get('sec'));
    if ((m = p.match(/^\/pet\/([A-Za-z0-9_-]+)\/([A-Za-z0-9_-]+)\/?$/))) return await viewPet(m[1], m[2]);
    app().innerHTML = `<div class="wrap empty"><h2>Page not found</h2><p><a href="/" data-go="/">Go home</a></p></div>`;
  } catch (e) {
    if (!alive()) return;
    if (e.status === 401) return go('/login?next=' + encodeURIComponent(location.pathname + location.search), { replace: true });
    app().innerHTML = `<div class="wrap empty stack"><h2>Couldn’t load this page</h2><p>${esc(errMsg(e))}</p><p><button class="btn sec" data-act="reload">Try again</button></p></div>`;
  }
}
const needLogin = () => go('/login?next=' + encodeURIComponent(location.pathname + location.search), { replace: true });

/* ---------- landing & home ---------- */
function landing() {
  app().innerHTML = `<div class="wrap stack l">
    <div class="lock">${PAW}${WORD}${TAGL}</div>
    <p class="center" style="font-size:18px;font-weight:700">One tap on your pet’s tag shows who they are, how to reach you, and how to get them home.</p>
    <div class="btns"><a class="btn big" href="/setup" data-go="/setup">Get started</a><a class="btn big sec" href="/login" data-go="/login">Log in</a></div>
    <div class="steps3"><ol>
      <li><div><b>Create your profile</b><div class="small mut">Your account, as an owner or a caretaker.</div></div></li>
      <li><div><b>Program your tag</b><div class="small mut">Hold the tag to your phone. That’s it.</div></div></li>
      <li><div><b>Add the details</b><div class="small mut">Contact, chip ID, health and care notes.</div></div></li>
    </ol></div>
    <div class="note">${ic('magnifying-glass')} <b>Found a pet with a Paw 360 tag?</b> Hold your phone near the tag to see who they belong to and start a return.</div>
  </div>`;
}
const petCard = (p) => `<a class="card cardlink" href="/pet/${p.hh}/${p.id}" data-go="/pet/${p.hh}/${p.id}"><div class="row">${avatar(p)}<div class="grow"><div class="row wrap2" style="gap:8px"><h3 style="margin:0">${esc(p.name)}</h3>${statusChip(p)}</div><div class="small mut">${p.walk ? 'Out on a walk now' : p.last?.meal?.at ? 'Ate ' + ago(p.last.meal.at) : 'No meals logged yet'}</div></div>${ic('chevron-right')}</div></a>`;
async function viewHome() {
  const me = st.me;
  if (!me) return landing();
  const stay = history.state?.stay;
  const active = me.returns.filter((r) => r.active);
  if (me.pets.length === 1 && !stay && !active.length) return go(`/pet/${me.pets[0].hh}/${me.pets[0].id}`, { replace: true });
  const mine = me.pets.filter((p) => p.role === 'owner'), care = me.pets.filter((p) => p.role !== 'owner');
  const urgent = me.pets.filter((p) => p.lost.on || p.recovery.on);
  const owner = me.user.type === 'owner';
  app().innerHTML = `<div class="wrap stack l" style="padding-top:22px">
    <div><h1>Hi, ${esc(first(me.user.name))}</h1><p class="mut">${owner ? 'Owner account' : 'Caretaker account'}</p></div>
    ${urgent.map((p) => `<a class="status ${p.recovery.on ? 'rec' : 'lost'} cardlink" href="/pet/${p.hh}/${p.id}" data-go="/pet/${p.hh}/${p.id}"><div class="h">${ic(p.recovery.on ? 'life-ring' : 'triangle-exclamation')} ${esc(p.name)}: ${p.recovery.on ? 'return in progress' : 'reported lost'}</div><span class="b">Open ${esc(p.name)}’s page ${ic('arrow-right')}</span></a>`).join('')}
    ${active.length ? `<section class="stack"><h2>Pets you’re returning</h2>${active.map(retCard).join('')}</section>` : ''}
    ${owner || mine.length ? `<section class="stack"><div class="row"><h2 class="grow">Your pets</h2><a class="btn sm sec" href="/setup" data-go="/setup">${ic('plus')} Add a pet</a></div>
      ${mine.length ? mine.map(petCard).join('') : `<div class="card soft stack center"><h3>Set up your first tag</h3><p class="mut">Create your pet’s profile and program the tag in about two minutes.</p><a class="btn" href="/setup" data-go="/setup">Start setup</a></div>`}</section>` : ''}
    ${care.length || !owner ? `<section class="stack"><h2>Pets you care for</h2>${care.length ? care.map(petCard).join('') : `<div class="card soft stack"><p>When an owner invites you, their pet shows up here. Ask them to send you an invite link from their Paw 360.</p></div>`}</section>` : ''}
    <form class="card stack s" data-form="pasteinvite"><label class="field"><span>Got an invite link?</span><input name="link" placeholder="Paste it here" autocomplete="off" autocapitalize="none"></label><p class="err"></p><button class="btn sec" type="submit">Open invite</button></form>
    ${!owner && !mine.length ? `<p class="small mut center">Own a pet too? <button class="linkbtn" data-act="settype" data-type="owner">Switch to an owner account</button></p>` : ''}
  </div>`;
}
const retCard = (r) => `<div class="card stack s"><div class="row">${avatar(r)}<div class="grow"><h3 style="margin:0">${esc(r.name)}</h3><div class="small mut">${r.active ? 'Return in progress · started ' + ago(r.at) : 'Home safe'}</div></div></div>${r.active && r.contact?.phone ? `<div class="btns"><a class="btn sm" href="${tel(r.contact.phone)}">${ic('phone')} Call ${esc(first(r.contact.ownerName) || 'owner')}</a><a class="btn sm sec" href="${sms(r.contact.phone)}">${ic('comment')} Text</a></div>` : ''}</div>`;

/* ---------- log in / sign up ---------- */
const pwField = (name, label, ac) => `<label class="field"><span>${label}</span><span class="pw"><input type="password" name="${name}" autocomplete="${ac}" required minlength="8" maxlength="200"><button type="button" data-act="pwtoggle" aria-label="Show password">${ic('eye')}</button></span>${ac === 'new-password' ? '<small>At least 8 characters.</small>' : ''}</label>`;
const typeCards = (type) => `<div class="types" role="radiogroup" aria-label="Account type">
  <label class="type"><input type="radio" name="type" value="owner" ${type !== 'caretaker' ? 'checked' : ''}>${ic('house-chimney')}<b>Owner</b><span>I own the pet</span></label>
  <label class="type"><input type="radio" name="type" value="caretaker" ${type === 'caretaker' ? 'checked' : ''}>${ic('hand-holding-heart')}<b>Caretaker</b><span>I walk, sit or care for someone’s pet</span></label></div>`;
const signupFields = (type = 'owner') => `${typeCards(type)}
  <label class="field"><span>Your name</span><input name="name" autocomplete="name" required maxlength="40"></label>
  <label class="field"><span>Email</span><input type="email" name="email" autocomplete="email" required autocapitalize="none" spellcheck="false"></label>
  <label class="field"><span>Phone <span class="mut">(optional)</span></span><input type="tel" name="phone" autocomplete="tel" maxlength="30"><small>Shown on your pet’s tag only if you allow it.</small></label>
  ${pwField('password', 'Password', 'new-password')}`;
const loginFields = () => `<label class="field"><span>Email</span><input type="email" name="email" autocomplete="username" required autocapitalize="none" spellcheck="false"></label>${pwField('password', 'Password', 'current-password')}`;
async function doSignup(fd) {
  const d = await api('POST', '/api/auth/signup', { name: fd.get('name'), email: fd.get('email'), phone: fd.get('phone') || '', password: fd.get('password'), type: fd.get('type') });
  setTok(d.token);
  await loadMe();
  header();
  syncPush();
}
async function doLogin(fd) {
  const d = await api('POST', '/api/auth/login', { email: fd.get('email'), password: fd.get('password') });
  setTok(d.token);
  await loadMe();
  header();
  syncPush();
}
function viewAuth(mode, q) {
  const next = safeNext(q.get('next'));
  if (st.me) return go(next || '/', { replace: true });
  const nq = next ? '?next=' + encodeURIComponent(next) : '';
  app().innerHTML = mode === 'login'
    ? `<div class="wrap stack l" style="padding-top:26px"><h1>Log in</h1>
        <form class="stack" data-form="login" data-next="${esc(next || '')}">${loginFields()}<p class="err" role="alert"></p><button class="btn big full" type="submit">Log in</button></form>
        <p class="center">New to Paw 360? <a href="/signup${nq}" data-go="/signup${nq}">Create an account</a></p>
        <p class="small mut center">Forgot your password? Password reset by email is coming soon.</p></div>`
    : `<div class="wrap stack l" style="padding-top:26px"><h1>Create your account</h1>
        <form class="stack" data-form="signup" data-next="${esc(next || '')}">${signupFields(q.get('type') === 'caretaker' ? 'caretaker' : 'owner')}<p class="err" role="alert"></p><button class="btn big full" type="submit">Create account</button></form>
        <p class="center">Already have an account? <a href="/login${nq}" data-go="/login${nq}">Log in</a></p></div>`;
}

/* ---------- setup wizard: 1 create profile · 2 program tag · 3 add details ---------- */
const getSetup = () => { const s = LS.get('pp_setup'); return s && Date.now() - (s.at || 0) < 12 * 3600e3 ? s : null; };
const putSetup = (s) => LS.set('pp_setup', s ? { ...s, at: Date.now() } : null);
const stepper = (n) => `<div class="stepper" aria-label="Step ${n} of 3">${['Create profile', 'Program your tag', 'Add details'].map((x, i) => `<div class="${i + 1 < n ? 'done' : i + 1 === n ? 'on' : ''}">${i + 1}. ${x}</div>`).join('')}</div>`;
async function viewSetup(q) {
  let s = getSetup() || {};
  const tag = q.get('tag');
  if (tag && /^[a-z0-9]{4,24}$/.test(tag) && s.tag !== tag) s = { step: 1, tag };
  if (!s.step || (s.step > 1 && !st.me)) s = { step: 1, tag: s.tag };
  putSetup(s);
  if (tag) history.replaceState({}, '', '/setup');
  return renderSetup(s);
}
async function renderSetup(s) {
  const el = app();
  if (s.step === 1) {
    const tagNote = s.tag ? `<div class="note ok">${ic('circle-check')} New tag detected. It will be linked to your pet in step 2.</div>` : '';
    if (st.me && st.me.user.type === 'caretaker') {
      el.innerHTML = `<div class="wrap stack l">${stepper(1)}<h1>Set up a tag</h1>${tagNote}<div class="card stack"><p>Your account is set up as a <b>caretaker</b>. Tags are set up by the pet’s owner, and owners can invite you from their Paw 360.</p><p>Own this pet?</p><button class="btn" data-act="settype" data-type="owner" data-then="setup">Switch to an owner account</button></div><a class="btn ghost" href="/" data-go="/">Not now</a></div>`;
      return;
    }
    el.innerHTML = st.me
      ? `<div class="wrap stack l">${stepper(1)}<div><h1>Create your pet’s profile</h1><p class="mut">Start with a name. You’ll add the rest in step 3.</p></div>${tagNote}
          <form class="stack" data-form="setup1">${dogStart()}<p class="err" role="alert"></p><button class="btn big full" type="submit">Next: program your tag</button></form></div>`
      : `<div class="wrap stack l">${stepper(1)}<div><h1>Create your profile</h1><p class="mut">Already have an account? <a href="/login?next=/setup" data-go="/login?next=/setup">Log in</a></p></div>${tagNote}
          <form class="stack" data-form="setup1new">${signupFields('owner')}
            <div class="owneronly stack">${dogStart()}</div>
            <div class="careonly note">Caretakers are added by the owner. After you create your account, open the invite link the owner sends you.</div>
            <p class="err" role="alert"></p><button class="btn big full" type="submit">Create profile</button></form></div>`;
    return;
  }
  if (s.step === 2) {
    st.tagctx = { hh: s.hh, pid: s.pid, name: s.name, wizard: true };
    if (!st.tagset || st.tagset.pid !== s.pid) st.tagset = { pid: s.pid };
    if (!s.tagLinked) armPending();
    el.innerHTML = `<div class="wrap stack l">${stepper(2)}<div><h1>Program your tag</h1><p class="mut">This connects the tag to ${esc(s.name)}’s page.</p></div>
      ${s.tagLinked ? `<div class="card stack center"><div class="bigok">${ic('check')}</div><h2>Tag linked to ${esc(s.name)}</h2><p class="mut">Anyone who taps it now sees ${esc(s.name)}’s page. Try it: hold your phone to the tag.</p></div><button class="btn big full" data-act="setupnext">Next: add details</button>`
        : `${s.tagError === 'taken' ? `<div class="note red">The tag you scanned is already linked to another Paw 360 account. Program a different tag below.</div>` : ''}<div id="tagset">${tagSetupHTML()}</div><button class="linkbtn" data-act="setupnext">Skip for now</button>`}</div>`;
    return;
  }
  const d = await api('GET', petPath(s.hh, s.pid));
  el.innerHTML = `<div class="wrap stack l">${stepper(3)}<div><h1>Add ${esc(d.pet.name)}’s details</h1><p class="mut">This is what someone sees when they scan the tag. You can change it any time.</p></div>
    <form class="stack l" data-form="setup3" data-hh="${esc(s.hh)}" data-pid="${esc(s.pid)}">${petForm(d.pet)}<p class="err" role="alert"></p><button class="btn big full" type="submit">Save and finish</button></form></div>`;
}
const dogStart = () => `${speciesPick('Dog')}<label class="field"><span>Your pet’s name</span><input name="dog" maxlength="40" autocomplete="off"></label>
  <div class="field"><span>Photo <span class="mut">(optional)</span></span>${photoPicker(null)}</div>`;
const photoPicker = (p) => `<div class="row"><span data-photo-prev>${avatar(p, 'm')}</span><label class="btn sm sec">${ic('camera')} ${p?.photo ? 'Change photo' : 'Add photo'}<input type="file" accept="image/*" data-photo hidden></label>${p?.photo ? `<button type="button" class="linkbtn" data-act="rmphoto">Remove</button>` : ''}</div>`;
const photoValue = (form) => { const i = form.querySelector('input[data-photo]'); return i && i._data !== undefined ? i._data : undefined; };
async function createDog(name, form) {
  const s = getSetup() || {};
  const species = new FormData(form).get('species') || 'Dog';
  const d = await api('POST', '/api/pets', { name, species, photo: photoValue(form), code: s.tag || undefined });
  putSetup({ step: 2, hh: d.hh, pid: d.pid, name, tag: s.tag, tagLinked: !!d.tag, tagError: d.tagError || null });
  await loadMe();
  renderSetup(getSetup());
  window.scrollTo(0, 0);
}

/* tag programming, shared by the wizard and "Add a tag" */
const hasNFC = () => 'NDEFReader' in window;
function tagSetupHTML() {
  const t = st.tagset, c = st.tagctx, n = esc(c.name);
  if (t.status === 'ok') return `<div class="card stack center"><div class="bigok">${ic('check')}</div><h2>Tag ready</h2><p class="mut">${n}’s tag is programmed and linked. Hold your phone to it to test.</p></div>`;
  const pre = `<div class="card stack"><h3>Tag came pre-programmed?</h3><ol class="howto"><li>Unlock your phone and open Paw 360 in your browser, logged in.</li><li>Hold the top of your phone near the tag.</li><li>Tap the link that pops up. The tag opens here and links to ${n} automatically.</li></ol></div>`;
  if (hasNFC() && t.mode !== 'blank') {
    return `<div class="card stack center"><div class="nfcart ${t.status === 'wait' ? 'wait' : ''}">${ic('tag')}</div>
      <p class="b">${t.status === 'wait' ? 'Hold the tag flat against the back of your phone…' : 'Tap the button, then hold the tag to the back of your phone.'}</p>
      ${t.status === 'wait' ? `<button class="btn ghost" data-act="nfcstop">Cancel</button>` : `<button class="btn big full" data-act="nfcwrite">${ic('wand-magic-sparkles')} Program my tag</button>`}
      <p class="err" role="alert">${esc(t.msg || '')}</p></div>${pre}`;
  }
  const blank = t.code
    ? `<div class="card stack"><h3>Write a blank tag</h3><ol class="howto"><li>Install the free <b>NFC Tools</b> app.</li><li>Open <b>Write</b> → <b>Add a record</b> → <b>URL / URI</b>.</li><li>Paste this link:<div class="copy" style="margin-top:6px"><code>${esc(tagUrl(t.code))}</code><button class="btn sm sec" data-act="copy" data-text="${esc(tagUrl(t.code))}">Copy</button></div></li><li>Tap <b>Write</b> and hold the tag to your phone.</li></ol><button class="btn full" data-act="blankdone">I’ve written my tag</button><p class="err" role="alert">${esc(t.msg || '')}</p></div>`
    : `<div class="card stack center"><span class="spin"></span></div>`;
  return `${hasNFC() ? '' : `<div class="seg" role="group" aria-label="Tag type"><button data-act="tagmode" data-mode="pre" aria-pressed="${t.mode !== 'blank'}">Pre-programmed tag</button><button data-act="tagmode" data-mode="blank" aria-pressed="${t.mode === 'blank'}">Blank tag</button></div>`}
    ${t.mode === 'blank' ? blank : pre}${hasNFC() ? `<button class="linkbtn" data-act="tagmode" data-mode="nfc">Use this phone to program it instead</button>` : ''}`;
}
function armPending() { const c = st.tagctx; if (c) LS.set('pp_pending', { hh: c.hh, pid: c.pid, name: c.name, at: Date.now() }); }
function renderTagset() {
  const box = $('#tagset');
  if (box) box.innerHTML = tagSetupHTML();
  st.fit?.();
}
function nfcErr(e) {
  if (e?.name === 'NotAllowedError') return 'NFC permission was denied. Allow NFC for this site and try again.';
  if (e?.name === 'NotSupportedError' || e?.name === 'NotReadableError') return 'This phone can’t write NFC tags from the browser. Turn on NFC in settings, or use the NFC Tools steps.';
  if (e?.name === 'AbortError') return '';
  if (e?.name === 'NetworkError') return 'Couldn’t finish writing. Hold the tag still against your phone and try again.';
  return errMsg(e);
}
async function tagLinked() {
  const c = st.tagctx;
  LS.set('pp_pending', null);
  st.tagset = { pid: c.pid, status: 'ok' };
  if (c.wizard) { putSetup({ ...getSetup(), tagLinked: true }); renderSetup(getSetup()); }
  else { renderTagset(); await refreshPet(true); }
}

function petForm(p) {
  const s = { owner: true, phone: true, email: false, address: false, chip: true, medical: true, log: true, ...(p.show || {}) };
  const c = p.care || {};
  const f = (name, label, opt = {}) => `<label class="field"><span>${label}</span>${opt.area ? `<textarea name="${name}" maxlength="${opt.max || 600}" placeholder="${esc(opt.ph || '')}">${esc(opt.v ?? p[name] ?? '')}</textarea>` : `<input name="${name}" type="${opt.type || 'text'}" value="${esc(opt.v ?? p[name] ?? '')}" maxlength="${opt.max || 60}" placeholder="${esc(opt.ph || '')}" ${opt.ac ? `autocomplete="${opt.ac}"` : 'autocomplete="off"'}>`}${opt.help ? `<small>${opt.help}</small>` : ''}</label>`;
  return `<fieldset><legend>Owner contact</legend>
      ${f('ownerName', 'Owner’s name', { ac: 'name' })}
      ${f('phone', 'Phone', { type: 'tel', max: 30, ac: 'tel' })}
      <div class="two">${f('phone2Name', 'Second contact <span class="mut">(optional)</span>', { max: 40, ph: 'e.g. Sam' })}${f('phone2', 'Their phone', { type: 'tel', max: 30 })}</div>
      ${f('email', 'Email', { type: 'email', max: 120, ac: 'email' })}
      ${f('address', 'Home address <span class="mut">(optional)</span>', { max: 200, help: 'Hidden from finders unless you turn it on below.' })}</fieldset>
    <fieldset><legend>About ${esc(p.name)}</legend>
      ${speciesPick(p.species)}
      <div class="field"><span>Photo</span>${photoPicker(p)}</div>
      ${f('name', 'Name', { max: 40 })}
      <div class="two">${f('breed', 'Breed')}${f('color', 'Color & markings')}</div>
      <div class="two"><label class="field"><span>Sex</span><select name="sex">${['', 'Male', 'Male (neutered)', 'Female', 'Female (spayed)'].map((x) => `<option ${p.sex === x ? 'selected' : ''} value="${x}">${x || '—'}</option>`).join('')}</select></label>${f('birthday', 'Birthday or age', { max: 20, ph: 'e.g. May 2021' })}</div>
      ${f('weight', 'Weight', { max: 20, ph: 'e.g. 32 lb' })}</fieldset>
    <fieldset><legend>Chip & health</legend>
      ${f('chip', 'Microchip ID', { max: 40 })}
      ${f('medical', 'Medical conditions', { area: true, ph: 'e.g. Epilepsy, takes medicine twice a day' })}
      ${f('allergies', 'Allergies', { max: 300, ph: 'e.g. Chicken' })}
      ${f('meds', 'Medications', { area: true, ph: 'Name, dose and when' })}
      <div class="two">${f('vet', 'Vet', { max: 80 })}${f('vetPhone', 'Vet phone', { type: 'tel', max: 30 })}</div></fieldset>
    <fieldset id="sec-care"><legend>Care sheet <span class="mut small">(for caretakers)</span></legend>
      ${f('care.food', 'Food', { max: 300, v: c.food, ph: 'Brand and amount' })}
      ${f('care.feeding', 'Feeding schedule', { area: true, max: 400, v: c.feeding, ph: 'e.g. 1 cup at 7am and 6pm' })}
      ${f('care.medsSchedule', 'Medication schedule', { area: true, max: 400, v: c.medsSchedule })}
      ${f('care.routine', 'Routine', { area: true, v: c.routine, ph: 'Walks, potty, bedtime, quirks' })}
      ${f('care.notes', 'Other notes', { area: true, max: 1000, v: c.notes })}</fieldset>
    <fieldset><legend>What finders see</legend><p class="small mut" style="margin-top:-6px">Choose what someone sees when they scan the tag. ${esc(p.name)}’s name and photo always show.</p>
      <div class="card" style="padding:4px 16px">${SHOWKEYS.map(([k, l]) => `<label class="sw"><span class="tx">${l}</span><input type="checkbox" name="show.${k}" ${s[k] ? 'checked' : ''}></label>`).join('')}</div></fieldset>`;
}
function readPetForm(f) {
  const o = { care: {}, show: {} };
  for (const [k, v] of new FormData(f).entries()) {
    if (typeof v !== 'string' || k.startsWith('show.')) continue;
    if (k.startsWith('care.')) o.care[k.slice(5)] = v; else o[k] = v;
  }
  for (const [k] of SHOWKEYS) { const el = f.elements['show.' + k]; if (el) o.show[k] = el.checked; }
  const ph = photoValue(f);
  if (ph !== undefined) o.photo = ph;
  return o;
}
async function viewEdit(hh, pid, sec) {
  if (!st.me) return needLogin();
  const d = await api('GET', petPath(hh, pid));
  if (d.role !== 'owner') return go(`/pet/${hh}/${pid}`, { replace: true });
  app().innerHTML = `<div class="wrap stack l"><button class="back" data-act="back">${ic('chevron-left')} Back</button><h1>Edit ${esc(d.pet.name)}</h1>
    <form class="stack l" data-form="editpet" data-hh="${esc(hh)}" data-pid="${esc(pid)}">${petForm(d.pet)}<p class="err" role="alert"></p>
    <div class="btns"><button class="btn big" type="submit">Save changes</button><button type="button" class="btn big ghost" data-act="back">Cancel</button></div></form></div>`;
  if (sec === 'care') $('#sec-care')?.scrollIntoView();
}

/* ---------- pet page: Owner | Caretaker swipe ---------- */
const petPath = (hh, pid) => `/api/pets/${hh}/${pid}?days=7&today=${dayKey()}`;
const isEditing = () => !!$('.scrim') || (document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) && app().contains(document.activeElement));
async function viewPet(hh, pid) {
  if (!st.me) return needLogin();
  const alive = mark();
  const d = await api('GET', petPath(hh, pid));
  if (!alive()) return;
  st.pet = d;
  st.petKey = `${hh}/${pid}`;
  st.day = dayKey();
  const many = st.me.pets.length > 1 || st.me.returns.length;
  app().innerHTML = `<div class="wrap">
    ${many ? `<a class="back" href="/" data-go="/" data-stay="1">${ic('chevron-left')} All pets</a>` : ''}
    <div class="phead" id="phead"></div>
    <div class="tabs" role="tablist" id="tabs" aria-label="Sections">
      <button role="tab" id="tab0" aria-controls="pane0" data-act="tab" data-i="0">${ic('house-chimney')} Owner</button>
      <button role="tab" id="tab1" aria-controls="pane1" data-act="tab" data-i="1">${ic('hand-holding-heart')} Caretaker</button>
      <span class="uline" id="uline"></span></div>
    <div class="track" id="track"><section class="pane" id="pane0" role="tabpanel" aria-labelledby="tab0"></section><section class="pane" id="pane1" role="tabpanel" aria-labelledby="tab1"></section></div></div>`;
  renderHead();
  renderPanes();
  setupSwipe();
  st.timers.push(setInterval(() => refreshPet(), 20000), setInterval(tickWalk, 1000));
}
async function refreshPet(force) {
  if (!st.pet || (!force && (document.hidden || isEditing()))) return;
  const key = st.petKey, [hh, pid] = key.split('/');
  try {
    const d = await api('GET', petPath(hh, pid));
    if (st.petKey !== key || !st.pet) return;
    st.pet = d;
    renderHead();
    renderPanes();
  } catch (e) { if (e.status === 403 || e.status === 404) go('/', { replace: true, state: { stay: true } }); }
}
function renderHead() { const p = st.pet.pet; $('#phead').innerHTML = `${avatar(p, 'm')}<div class="grow"><h1>${esc(p.name)}</h1><div class="row wrap2" style="gap:8px;margin-top:4px">${statusChip(p)}${p.breed ? `<span class="small mut">${esc(p.breed)}</span>` : ''}</div></div>`; }
function renderPanes() {
  const d = st.pet;
  $('#pane0').innerHTML = d.role === 'owner' ? ownerPane(d) : ownerPaneReadOnly(d);
  $('#pane1').innerHTML = carePane(d);
  tickWalk();
  st.fit?.();
}
function setupSwipe() {
  const tr = $('#track'), ul = $('#uline');
  const key = 'pp_tab_' + st.petKey;
  const start = SS.get(key) ?? (st.pet.role === 'owner' && st.me.user.type === 'owner' ? 0 : 1);
  let moving = false, settle = null;
  const panes = () => [$('#pane0'), $('#pane1')];
  const update = () => {
    const max = tr.scrollWidth - tr.clientWidth;
    const p = max > 0 ? Math.min(1, Math.max(0, tr.scrollLeft / max)) : 0;
    ul.style.setProperty('--p', p);
    const i = Math.round(p);
    $$('#tabs [role=tab]').forEach((b, j) => { b.setAttribute('aria-selected', String(j === i)); b.tabIndex = j === i ? 0 : -1; });
    return i;
  };
  const fit = () => {
    if (!tr.isConnected || moving) return;
    const i = update();
    const pane = panes()[i];
    tr.style.height = pane.offsetHeight + 'px';
    SS.set(key, i);
  };
  st.fit = fit;
  st.tabIndex = () => update();
  tr.addEventListener('scroll', () => {
    if (!moving) { moving = true; tr.style.height = Math.max(...panes().map((p) => p.offsetHeight)) + 'px'; }
    update();
    clearTimeout(settle);
    settle = setTimeout(() => { moving = false; fit(); }, 160);
  }, { passive: true });
  st.ro = new ResizeObserver(() => fit());
  panes().forEach((p) => st.ro.observe(p));
  tr.scrollLeft = start * tr.clientWidth;
  requestAnimationFrame(() => { tr.scrollLeft = start * tr.clientWidth; moving = false; fit(); });
}
function showTab(i) {
  const tr = $('#track');
  if (!tr) return;
  tr.scrollTo({ left: i * tr.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  const tabs = $('#tabs');
  const y = tabs.getBoundingClientRect().top + scrollY - $('#hdr').offsetHeight;
  if (scrollY > y + 2) window.scrollTo({ top: y });
}
function tickWalk() {
  $$('[data-walk]').forEach((el) => {
    const s = Math.max(0, Math.floor((Date.now() - Number(el.dataset.walk)) / 1000));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
    el.textContent = `${h ? h + ':' : ''}${String(m).padStart(h ? 2 : 1, '0')}:${String(x).padStart(2, '0')}`;
  });
}

/* Owner pane */
function lastSeen(p) {
  const s = p.lastScan, l = p.lastLoc;
  if (!s && !l) return `<p class="small">No one has scanned the tag yet.</p>`;
  return `<p class="small">Last scanned ${ago(s?.at || l.at)}${l ? ` · <a href="${mapUrl(l)}" target="_blank" rel="noopener">last known location</a> (${ago(l.at)})` : ''}</p>`;
}
function statusCard(d, can) {
  const p = d.pet, n = esc(p.name);
  if (p.recovery?.on) {
    const r = p.recovery, f = r.finder;
    const loc = p.lastLoc && p.lastLoc.at >= r.since ? p.lastLoc : r.loc;
    return `<div class="status rec"><div class="h">${ic('life-ring')} Return in progress</div>
      <p>${f ? `<b>${esc(f.name || 'The finder')}</b> found ${n} and is returning them.` : `Someone found ${n} and started a return ${ago(r.at)}. Their contact details will appear here.`}</p>
      ${f ? `<div class="card" style="padding:12px 14px"><div class="kv">${kvRow('Phone', f.phone ? phoneLink(f.phone) : '')}${kvRow('Email', f.email ? `<a href="mailto:${esc(f.email)}">${esc(f.email)}</a>` : '')}${kvRow('Message', esc(f.msg))}${kvRow('Account', f.member ? 'Paw 360 member' : 'Guest')}</div></div>` : ''}
      ${f?.phone ? `<div class="btns"><a class="btn" href="${tel(f.phone)}">${ic('phone')} Call</a><a class="btn sec" href="${sms(f.phone)}">${ic('comment')} Text</a></div>` : ''}
      ${loc ? `<a class="btn ghost" href="${mapUrl(loc)}" target="_blank" rel="noopener">${ic('location-dot')} Where they are · ${ago(loc.at || r.at)}</a>` : `<p class="small">No location shared yet.</p>`}
      ${can ? `<button class="btn ok full" data-act="home">${ic('house')} ${n} is home safe</button>` : ''}</div>`;
  }
  if (p.lost?.on) {
    return `<div class="status lost"><div class="h">${ic('triangle-exclamation')} ${n} is reported lost</div>
      <p>Since ${ago(p.lost.since)}. Anyone who taps ${n}’s tag sees a missing-${kind(p)} warning, their location is logged, and you get an alert.</p>
      ${p.lost.msg ? `<p><b>Your message:</b> ${esc(p.lost.msg)}</p>` : ''}${p.lost.reward ? `<p><b>Reward:</b> ${esc(p.lost.reward)}</p>` : ''}
      ${lastSeen(p)}
      ${can ? `<div class="btns"><button class="btn white" data-act="home">${ic('house')} ${n} is home safe</button><button class="btn ghost" style="color:#fff;border-color:rgba(255,255,255,.65)" data-act="lostsheet">Edit message</button></div>` : ''}</div>`;
  }
  return `<div class="status home"><div class="h" style="color:var(--ok)">${ic('house')} ${n} is home</div>${lastSeen(p)}
    ${can ? `<button class="btn redo full" data-act="lostsheet">${ic('triangle-exclamation')} Report ${n} lost</button>` : ''}</div>`;
}
function profileRows(p) {
  return kvRow('Owner', esc(p.ownerName)) + kvRow('Phone', p.phone ? phoneLink(p.phone) : '') + kvRow(esc(p.phone2Name || 'Second contact'), p.phone2 ? phoneLink(p.phone2) : '')
    + kvRow('Email', esc(p.email)) + kvRow('Address', esc(p.address)) + kvRow('Breed', esc(p.breed)) + kvRow('Color', esc(p.color)) + kvRow('Sex', esc(p.sex))
    + kvRow('Birthday', esc(p.birthday)) + kvRow('Weight', esc(p.weight)) + kvRow('Microchip', esc(p.chip)) + kvRow('Medical', esc(p.medical))
    + kvRow('Allergies', esc(p.allergies)) + kvRow('Medications', esc(p.meds)) + kvRow('Vet', p.vet || p.vetPhone ? `${esc(p.vet)}${p.vetPhone ? ` · ${phoneLink(p.vetPhone)}` : ''}` : '');
}
function ownerPane(d) {
  const p = d.pet, n = esc(p.name), base = `/pet/${d.hh}/${p.id}`;
  const s = { owner: true, phone: true, email: false, address: false, chip: true, medical: true, log: true, ...(p.show || {}) };
  const rows = profileRows(p);
  const me = st.me.user.uid;
  const owners = d.members.filter((m) => m.role === 'owner').length;
  return `${statusCard(d, true)}
    ${st.push !== 'on' ? `<div class="card soft stack">${alertsBlock(true)}</div>` : ''}
    <div class="card"><div class="hd"><h3>Profile</h3><a class="btn sm sec" href="${base}/edit" data-go="${base}/edit">${ic('pen')} Edit</a></div>
      ${rows ? `<div class="kv">${rows}</div>` : `<p class="mut">Add contact, chip and health details so a finder knows how to help.</p>`}</div>
    <div class="card"><div class="hd"><h3>What finders see</h3>${d.tags[0] ? `<a class="btn sm ghost" href="/t/${d.tags[0].id}?preview=1" data-go="/t/${d.tags[0].id}?preview=1">Preview</a>` : ''}</div>
      <div>${SHOWKEYS.map(([k, l]) => `<label class="sw"><span class="tx">${l}</span><input type="checkbox" data-show="${k}" ${s[k] ? 'checked' : ''}></label>`).join('')}
      <label class="sw"><span class="tx">Alert me on every scan, not only when lost</span><input type="checkbox" data-alertscan ${p.alerts?.scan !== false ? 'checked' : ''}></label></div></div>
    <div class="card"><div class="hd"><h3>Tags</h3><button class="btn sm sec" data-act="addtag">${ic('plus')} Add a tag</button></div>
      ${d.tags.length ? `<div class="list">${d.tags.map((t) => `<div class="li"><span class="ic">${ic('tag')}</span><div class="tx"><div class="t1">${esc(t.label || 'Tag')}</div><div class="t2">${t.written ? 'Programmed' : 'Not programmed yet'}${t.locked ? ' · Locked' : ''} · ${esc(t.id)}</div></div><button class="x" data-act="tagmenu" data-code="${esc(t.id)}" aria-label="Tag options">${ic('ellipsis')}</button></div>`).join('')}</div>` : `<p class="mut">No tag linked yet.</p>`}</div>
    <div class="card"><div class="hd"><h3>People</h3></div>
      <div class="list">${d.members.map((m) => `<div class="li"><span class="ini">${esc((m.name || '?').slice(0, 1).toUpperCase())}</span><div class="tx"><div class="t1">${esc(m.name)}${m.uid === me ? ' <span class="mut">(you)</span>' : ''}</div><div class="t2">${m.role === 'owner' ? 'Owner' : 'Caretaker'}${m.phone ? ` · ${phoneLink(m.phone)}` : ''}</div></div>${m.uid !== me ? `<button class="x" data-act="rmmember" data-uid="${esc(m.uid)}" data-name="${esc(m.name)}" aria-label="Remove ${esc(m.name)}">${ic('user-minus')}</button>` : owners > 1 ? `<button class="btn sm ghost" data-act="leave">Leave</button>` : ''}</div>`).join('')}</div>
      <div class="btns" style="margin-top:12px"><button class="btn sec" data-act="invite" data-role="caretaker">${ic('user-plus')} Invite a caretaker</button><button class="btn ghost" data-act="invite" data-role="owner">Invite a co-owner</button></div></div>
    <div class="card"><div class="hd"><h3>Activity</h3></div>${d.events.length ? `<div class="list">${d.events.slice(0, 12).map(eventRow).join('')}</div>` : `<p class="mut">Tag scans and returns will show up here.</p>`}</div>
    <button class="btn ghost full" style="color:var(--red)" data-act="delpet">${ic('trash-can')} Delete ${n}’s profile</button>`;
}
function eventRow(e) {
  const E = { scan: ['tag', '', 'Tag scanned'], lost_scan: ['triangle-exclamation', 'red', 'Tag scanned while lost'], return: ['life-ring', 'amb', 'Return started'], finder: ['user-check', 'amb', `${esc(e.who || 'The finder')} shared contact details`], return_loc: ['location-dot', 'amb', 'Finder shared their location'], lost: ['triangle-exclamation', 'red', `Reported lost${e.who ? ' by ' + esc(e.who) : ''}`], home: ['house', 'ok', `Marked home safe${e.who ? ' by ' + esc(e.who) : ''}`] }[e.type] || ['circle', '', esc(e.type)];
  return `<div class="li"><span class="ic ${E[1]}">${ic(E[0])}</span><div class="tx"><div class="t1">${E[2]}</div><div class="t2">${ago(e.at)}${e.loc ? ` · <a href="${mapUrl(e.loc)}" target="_blank" rel="noopener">map</a>` : ''}</div></div></div>`;
}
function ownerPaneReadOnly(d) {
  const p = d.pet;
  const owners = d.members.filter((m) => m.role === 'owner');
  const rows = profileRows(p);
  const me = st.me.user.uid;
  return `${statusCard(d, false)}
    <div class="card"><div class="hd"><h3>Owner</h3></div><div class="list">${owners.map((m) => `<div class="li"><span class="ini">${esc(m.name.slice(0, 1).toUpperCase())}</span><div class="tx"><div class="t1">${esc(m.name)}</div><div class="t2">${m.phone ? esc(m.phone) : 'No phone on file'}</div></div>${m.phone ? `<a class="btn sm" href="${tel(m.phone)}" aria-label="Call ${esc(m.name)}">${ic('phone')}</a>` : ''}</div>`).join('')}</div></div>
    <div class="card"><div class="hd"><h3>Profile</h3></div>${rows ? `<div class="kv">${rows}</div>` : `<p class="mut">The owner hasn’t added details yet.</p>`}</div>
    <div class="card"><div class="hd"><h3>People</h3></div><div class="list">${d.members.map((m) => `<div class="li"><span class="ini">${esc(m.name.slice(0, 1).toUpperCase())}</span><div class="tx"><div class="t1">${esc(m.name)}${m.uid === me ? ' <span class="mut">(you)</span>' : ''}</div><div class="t2">${m.role === 'owner' ? 'Owner' : 'Caretaker'}</div></div>${m.uid === me ? `<button class="btn sm ghost" data-act="leave">Leave</button>` : ''}</div>`).join('')}</div></div>
    <p class="small mut center">Only owners can change the profile, tags and lost mode.</p>`;
}

/* Caretaker pane */
function carePane(d) {
  const p = d.pet, n = esc(p.name), c = p.care || {};
  const tile = (i, l, x) => `<div class="tile ${x ? '' : 'stale'}">${ic(i)}<b>${x ? agoShort(x.at) : '—'}</b><span>${l}${x?.who ? ' · ' + esc(first(x.who)) : ''}</span></div>`;
  const care = kvRow('Food', esc(c.food)) + kvRow('Feeding', esc(c.feeding)) + kvRow('Med schedule', esc(c.medsSchedule)) + kvRow('Medications', esc(p.meds)) + kvRow('Allergies', esc(p.allergies))
    + kvRow('Medical', esc(p.medical)) + kvRow('Routine', esc(c.routine)) + kvRow('Notes', esc(c.notes)) + kvRow('Vet', p.vet || p.vetPhone ? `${esc(p.vet)}${p.vetPhone ? ` · ${phoneLink(p.vetPhone)}` : ''}` : '')
    + kvRow('Owner', p.ownerName || p.phone ? `${esc(p.ownerName)}${p.phone ? ` · ${phoneLink(p.phone)}` : ''}` : '');
  return `${p.walk ? `<div class="walk">${ic('shoe-prints')}<div class="grow"><div class="t" data-walk="${p.walk.start}">0:00</div><div class="small">Walk started by ${esc(first(p.walk.who))} at ${clock(p.walk.start)}</div></div><button class="btn white sm" data-act="walkend">End walk</button><button class="x" style="color:#fff" data-act="walkcancel" aria-label="Cancel walk">${ic('xmark')}</button></div>` : ''}
    <div class="tiles">${tile('bowl-food', 'Meal', p.last?.meal)}${tile('pills', 'Meds', p.last?.meds)}${tile('shoe-prints', 'Walk', p.last?.walk)}</div>
    <div><h3 style="margin-bottom:10px">Log care for ${n}</h3><div class="qgrid">
      <button class="qb prime" data-act="log" data-t="meal">${ic('bowl-food')}Fed</button>
      <button class="qb" data-act="log" data-t="meds">${ic('pills')}Meds</button>
      ${p.walk ? `<button class="qb walking" data-act="walkend">${ic('flag-checkered')}End walk</button>` : `<button class="qb" data-act="walkstart">${ic('shoe-prints')}Walk</button>`}
      <button class="qb" data-act="log" data-t="water">${ic('droplet')}Water</button>
      <button class="qb" data-act="log" data-t="potty">${ic('poo')}Potty</button>
      <button class="qb" data-act="log" data-t="treat">${ic('bone')}Treat</button>
      <button class="qb" data-act="log" data-t="groom">${ic('scissors')}Groom</button>
      <button class="qb" data-act="log" data-t="note">${ic('pen')}Note</button></div></div>
    <div class="card"><div class="hd"><h3>Care sheet</h3>${d.role === 'owner' ? `<a class="btn sm sec" href="/pet/${d.hh}/${p.id}/edit?sec=care" data-go="/pet/${d.hh}/${p.id}/edit?sec=care">${ic('pen')} Edit</a>` : ''}</div>
      ${care ? `<div class="kv">${care}</div>` : `<p class="mut">${d.role === 'owner' ? 'Add feeding, meds and routine so caretakers know what to do.' : 'The owner hasn’t filled in the care sheet yet.'}</p>`}</div>
    ${timelineCard(d)}
    <button class="btn ghost full" data-act="report">${ic('share-nodes')} Share ${st.day === dayKey() ? 'today’s' : 'this day’s'} report</button>`;
}
function dayEntries(d, day) {
  const l = d.logs.find((x) => x.day === day);
  return Object.entries(l?.entries || {}).map(([id, e]) => ({ id, ...e })).sort((a, b) => b.at - a.at);
}
function entryText(e) {
  return `${LT[e.type]?.l || e.type}${e.amount ? ' · ' + esc(e.amount) : ''}${e.med ? ' · ' + esc(e.med) : ''}${e.dur ? ' · ' + mins(e.dur) : ''}`;
}
function timelineCard(d) {
  const today = dayKey(), y = new Date();
  y.setDate(y.getDate() - 1);
  const days = [...new Set([today, dayKey(y), ...d.logs.map((l) => l.day)])].sort().reverse().slice(0, 7);
  const sel = days.includes(st.day) ? st.day : today;
  const list = dayEntries(d, sel);
  const me = st.me.user.uid;
  return `<div class="card"><div class="hd"><h3>Timeline</h3></div>
    <div class="days" role="group" aria-label="Day">${days.map((k) => `<button data-act="day" data-day="${k}" aria-pressed="${k === sel}">${dayLabel(k)}</button>`).join('')}</div>
    ${list.length ? `<div class="list" style="margin-top:6px">${list.map((e) => `<div class="li"><span class="ic">${ic(LT[e.type]?.i || 'circle')}</span><div class="tx"><div class="t1">${entryText(e)}</div><div class="t2">${clock(e.at)} · ${esc(e.who)}${e.note ? ' — ' + esc(e.note) : ''}</div></div>${d.role === 'owner' || e.by === me ? `<button class="x" data-act="dellog" data-day="${sel}" data-eid="${esc(e.id)}" aria-label="Delete entry">${ic('trash-can')}</button>` : ''}</div>`).join('')}</div>` : `<p class="empty">Nothing logged ${sel === today ? 'yet today' : 'this day'}.</p>`}</div>`;
}
const pp = () => { const [hh, pid] = st.petKey.split('/'); return `/api/pets/${hh}/${pid}`; };
async function addLog(type, extra = {}) {
  const id = rnd(12), day = dayKey();
  await api('POST', pp() + '/log', { day, entry: { id, type, at: Date.now(), ...extra } });
  st.day = day;
  await refreshPet(true);
  toast(`${LT[type].l} logged for ${st.pet.pet.name}`, async () => { await api('DELETE', `${pp()}/log/${day}/${id}`); await refreshPet(true); });
}
function recentWarn(type, hours) {
  const x = st.pet.pet.last?.[type];
  if (!x || Date.now() - x.at > hours * 3600e3) return '';
  return `<div class="note amb">${ic('circle-exclamation')} ${esc(st.pet.pet.name)} already had ${type === 'meal' ? 'a meal' : 'meds'} ${ago(x.at)}${x.who ? ` (logged by ${esc(first(x.who))})` : ''}.</div>`;
}

/* ---------- public tag page ---------- */
async function viewTag(code, preview) {
  const alive = mark();
  const d = await api('GET', `/api/public/tag/${code}`);
  if (!alive()) return;
  if (d.status !== 'claimed') return unclaimed(code, d);
  if (d.member && !preview) return go(`/pet/${d.member.hh}/${d.member.pid}`, { replace: true });
  let ret = LS.get('pp_ret_' + code);
  if (ret && Date.now() - ret.at > 24 * 3600e3) { ret = null; LS.set('pp_ret_' + code, null); }
  st.pub = { code, pet: d.pet, preview, loc: { state: 'idle' }, ret: preview ? null : ret, mode: null };
  renderPublic();
  if (!preview && !st.pub.ret) startScan();
}
async function unclaimed(code, d = {}) {
  if (d.maker) {
    app().innerHTML = `<div class="wrap stack l" style="padding-top:26px">
      <div class="center stack"><div class="bigok">${ic('check')}</div><h1>This tag works</h1><p class="mut">It’s one of your tags and ready to sell. When a customer scans it, they’re taken straight to setup.</p></div>
      <div class="card"><div class="kv">${kvRow('Code', esc(code))}${kvRow('Programmed', d.maker.written ? 'Yes' : 'Not marked yet')}${kvRow('Locked', d.maker.locked ? 'Yes' : 'No')}</div></div>
      <a class="btn big sec full" href="/maker" data-go="/maker">${ic('tags')} Back to Program tags</a>
      <p class="small mut center">Keeping this one? <a href="/setup?tag=${code}" data-go="/setup?tag=${code}">Set it up for your own pet</a></p></div>`;
    return;
  }
  const pend = LS.get('pp_pending');
  if (st.me && pend && Date.now() - pend.at < 1800e3) {
    LS.set('pp_pending', null);
    try {
      await api('PUT', `/api/tags/${code}`, { hh: pend.hh, pid: pend.pid, written: true, label: 'Collar tag' });
      const s = getSetup();
      toast(`Tag linked to ${pend.name}`);
      if (s && s.pid === pend.pid) { putSetup({ ...s, step: 2, tagLinked: true }); return go('/setup', { replace: true }); }
      return go(`/pet/${pend.hh}/${pend.pid}`, { replace: true });
    } catch (e) { toast(errMsg(e)); }
  }
  const owned = st.me ? st.me.pets.filter((p) => p.role === 'owner') : [];
  app().innerHTML = `<div class="wrap stack l" style="padding-top:26px">
    <div class="center stack"><div class="nfcart">${ic('tag')}</div><h1>New Paw 360 tag</h1><p class="mut">This tag isn’t linked to a pet yet.</p></div>
    ${owned.length ? `<div class="card stack"><h3>Link it to</h3>${owned.map((p) => `<button class="btn sec full" style="justify-content:flex-start" data-act="linkhere" data-code="${code}" data-hh="${esc(p.hh)}" data-pid="${esc(p.id)}">${avatar(p, 's')} ${esc(p.name)}</button>`).join('')}</div>` : ''}
    <a class="btn big full" href="/setup?tag=${code}" data-go="/setup?tag=${code}">${ic('plus')} ${owned.length ? 'Set up a new pet' : 'Set up this tag'}</a>
    ${st.me ? '' : `<p class="center">Already have an account? <a href="/login?next=/t/${code}" data-go="/login?next=/t/${code}">Log in</a></p>`}</div>`;
}
const callRow = (c, label) => (c?.phone ? `<div class="callrow"><a class="btn white" href="${tel(c.phone)}">${ic('phone')} Call ${esc(label || first(c.ownerName) || 'owner')}</a><a class="btn white" href="${sms(c.phone)}">${ic('comment')} Text</a></div>` : '');
function infoCards(p) {
  const has = (k) => k in p;
  const basic = kvRow(`${kind(p) === 'cat' ? 'Cat' : 'Dog'}’s name`, esc(p.name)) + (has('ownerName') ? kvRow('Owner’s name', esc(p.ownerName) || '<span class="mut">Not listed</span>') : '')
    + (has('phone') ? kvRow('Contact', p.phone ? phoneLink(p.phone) : '<span class="mut">Not listed</span>') : '') + (p.phone2 ? kvRow(esc(p.phone2Name || 'Other contact'), phoneLink(p.phone2)) : '')
    + (p.email ? kvRow('Email', `<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>`) : '') + (p.address ? kvRow('Address', esc(p.address)) : '')
    + (has('chip') ? kvRow('Microchip ID', esc(p.chip) || '<span class="mut">Not listed</span>') : '') + kvRow('Breed', esc(p.breed)) + kvRow('Color', esc(p.color)) + kvRow('Sex', esc(p.sex));
  return `<div class="card"><h3 style="margin-bottom:12px">Basic information</h3><div class="kv">${basic}</div></div>
    ${has('medical') ? `<div class="card"><h3 style="margin-bottom:12px">Health</h3><div class="kv">${kvRow('Medical conditions', esc(p.medical) || '<span class="mut">None listed</span>')}${kvRow('Allergies', esc(p.allergies) || '<span class="mut">None listed</span>')}${kvRow('Medications', esc(p.meds) || '<span class="mut">None listed</span>')}</div></div>` : ''}
    ${p.last ? `<div class="card"><h3 style="margin-bottom:12px">Recent care</h3><div class="loglast"><div><span>Last ate</span><b>${p.last.meal ? ago(p.last.meal) : 'Not logged'}</b></div><div><span>Last meds</span><b>${p.last.meds ? ago(p.last.meds) : 'Not logged'}</b></div></div></div>` : ''}`;
}
function locLine() {
  const L = st.pub.loc;
  if (L.state === 'pending' || L.state === 'idle') return `<span class="spin"></span> Logging your location and alerting the owner…`;
  if (L.state === 'ok') return `${ic('location-dot')} The current location has been logged and the owner has been notified.`;
  return `${ic('bell')} The owner has been notified. Your location couldn’t be logged.`;
}
function renderPublic() {
  const P = st.pub, p = P.pet, n = esc(p.name);
  if (P.ret) return renderReturn();
  const prev = P.preview ? `<div class="prevbar"><div class="wrap">${ic('eye')} Preview: this is what finders see<a href="#" data-act="back">Close</a></div></div>` : '';
  const dis = P.preview ? 'disabled' : '';
  let top;
  if (p.lost.on && !p.recovery.on) {
    top = `<div class="band red"><div class="wrap">
      <div class="warn" role="alert"><div class="tri">${ic('triangle-exclamation')}</div><h1>MISSING ${kind(p).toUpperCase()}</h1><p>The owner has reported this ${kind(p)} missing.</p></div>
      <div class="locline" id="locline" aria-live="polite">${P.preview ? `${ic('location-dot')} The current location has been logged and the owner has been notified.` : locLine()}</div>
      ${!P.preview && ['denied', 'unavailable', 'timeout', 'unsupported'].includes(P.loc.state) ? `<button class="btn white" data-act="shareloc">${ic('location-crosshairs')} Share my location</button>` : ''}
      ${avatar(p, 'xl')}<h2 style="font-size:28px">${n}</h2>
      ${p.lost.msg ? `<p style="font-weight:700">“${esc(p.lost.msg)}”</p>` : ''}${p.lost.reward ? `<p class="b">Reward: ${esc(p.lost.reward)}</p>` : ''}
      <button class="btn white big" data-act="startreturn" ${dis}>${ic('hand-holding-heart')} I have this ${kind(p)}</button>
      ${callRow(p)}</div></div>`;
  } else if (p.recovery.on) {
    top = `<div class="band amb"><div class="wrap">${avatar(p, 'xl')}<h1>${n}</h1><p class="b">${ic('life-ring')} A return is already in progress. Thank you for helping!</p>${callRow(p)}</div></div>`;
  } else {
    top = `<div class="band"><div class="wrap">${avatar(p, 'xl')}<h1>Hi, I’m ${n}!</h1>${p.ownerName ? `<p class="b">I belong to ${esc(p.ownerName)}.</p>` : ''}${callRow(p)}</div></div>`;
  }
  const cta = p.lost.on && !p.recovery.on ? '' : `<div class="card soft stack center"><h3>${p.recovery.on ? `Also have ${n}?` : `Found ${n}?`}</h3><p class="mut">Let the owner know right away. They get an alert with your location.</p><button class="btn big full" data-act="startreturn" ${dis}>${ic('hand-holding-heart')} Initiate return</button></div>`;
  app().innerHTML = `${prev}${top}<div class="wrap stack" style="padding-top:20px">${infoCards(p)}${cta}<p class="small mut center" style="padding-top:8px">${PAW.replace('class="lp"', 'class="lp" style="width:22px;vertical-align:-5px"')} Protected by Paw 360</p></div>`;
}
async function postScan(loc) {
  try { await api('POST', `/api/public/tag/${st.pub.code}/scan`, loc ? { loc } : {}); } catch {}
}
async function startScan() {
  const P = st.pub;
  if (P.pet.lost.on && !P.pet.recovery.on) {
    P.loc = { state: 'pending' };
    const r = await getLoc();
    if (st.pub !== P) return;
    await postScan(r.loc);
    P.loc = r.loc ? { state: 'ok', loc: r.loc } : { state: r.err };
    if (!P.ret) renderPublic();
  } else postScan(null);
}
function renderReturn() {
  const P = st.pub, p = P.pet, r = P.ret, n = esc(p.name);
  const owner = esc(first(r.contact?.ownerName) || 'The owner');
  if (r.step === 'done') {
    app().innerHTML = `<div class="band"><div class="wrap"><div class="bigok" style="background:#fff">${ic('check')}</div><h1>Thank you${r.who ? ', ' + esc(first(r.who)) : ''}!</h1><p class="b">${owner} has your contact details and will reach out to get ${n} home.</p>${callRow(r.contact)}</div></div>
      <div class="wrap stack" style="padding-top:20px"><div class="card stack s"><h3>While you wait</h3><ul style="margin:0;padding-left:20px;display:grid;gap:6px"><li>Keep ${n} somewhere safe and enclosed, with water.</li><li>Check the health notes below for allergies or meds.</li><li>Can’t reach the owner? A vet or shelter can scan ${n}’s microchip${p.chip ? ` (ID ${esc(p.chip)})` : ''}.</li></ul></div>
      ${infoCards(p)}${st.me ? `<a class="btn sec" href="/" data-go="/" data-stay="1">Go to my Paw 360</a>` : ''}</div>`;
    return;
  }
  const mode = P.mode;
  const msg = `<label class="field"><span>Message for the owner <span class="mut">(optional)</span></span><textarea name="msg" maxlength="500" placeholder="e.g. Found near the park on 5th. I’m home all evening."></textarea></label>`;
  let form = '';
  if (st.me) {
    const u = st.me.user;
    form = `<form class="card stack" data-form="retshare"><h3>Share your Paw 360 account</h3><p class="mut">${owner} will see your name${u.phone ? ', phone' : ''} and email.</p><div class="kv">${kvRow('Name', esc(u.name))}${kvRow('Phone', esc(u.phone) || '<span class="mut">None on your account</span>')}${kvRow('Email', esc(u.email))}</div>${msg}<p class="err" role="alert"></p><button class="btn big full" type="submit">${ic('share-from-square')} Share my account with ${owner === 'The owner' ? 'the owner' : owner}</button></form>
      ${mode === 'guest' ? '' : `<button class="linkbtn" data-act="retmode" data-m="guest">Continue as a guest instead</button>`}`;
  }
  if (!st.me && !mode) {
    form = `<div class="stack"><button class="btn big full" data-act="retmode" data-m="login">${ic('right-to-bracket')} Log in & share my account</button><button class="btn big full sec" data-act="retmode" data-m="guest">${ic('user')} Continue as guest</button><p class="small mut center">No account needed to return a pet.</p></div>`;
  } else if (mode === 'login') {
    form = `<form class="card stack" data-form="retlogin"><h3>Log in to share your account</h3>${loginFields()}${msg}<p class="err" role="alert"></p><button class="btn big full" type="submit">Log in & share</button><p class="center small">New to Paw 360? <button type="button" class="linkbtn" data-act="retmode" data-m="signup">Create an account</button> · <button type="button" class="linkbtn" data-act="retmode" data-m="guest">Guest</button></p></form>`;
  } else if (mode === 'signup') {
    form = `<form class="card stack" data-form="retsignup"><h3>Create an account and share it</h3>${signupFields('owner')}${msg}<p class="err" role="alert"></p><button class="btn big full" type="submit">Create account & share</button><p class="center small"><button type="button" class="linkbtn" data-act="retmode" data-m="login">Log in instead</button> · <button type="button" class="linkbtn" data-act="retmode" data-m="guest">Guest</button></p></form>`;
  } else if (mode === 'guest') {
    form += `<form class="card stack" data-form="retguest"><h3>Continue as a guest</h3><label class="field"><span>Your name</span><input name="name" autocomplete="name" maxlength="60"></label><label class="field"><span>Your phone</span><input name="phone" type="tel" autocomplete="tel" maxlength="30"></label>${msg}<p class="err" role="alert"></p><button class="btn big full" type="submit">Send to the owner</button>${st.me ? '' : `<p class="center small"><button type="button" class="linkbtn" data-act="retmode" data-m="login">Log in instead</button></p>`}</form>`;
  }
  app().innerHTML = `<div class="band amb"><div class="wrap"><div class="warn"><div class="tri" style="animation:none">${ic('life-ring')}</div><h1>Recovery mode is on</h1><p>${owner} has been notified that ${n} was found.</p></div>
      <div class="locline">${r.locShared ? `${ic('location-dot')} Your location was shared with the owner.` : `${ic('location-crosshairs')} Your location wasn’t shared yet.`}</div>
      ${r.locShared ? '' : `<button class="btn white" data-act="retloc">${ic('location-crosshairs')} Share my location</button>`}${callRow(r.contact)}</div></div>
    <div class="wrap stack" style="padding-top:20px"><div><h2>How should the owner reach you?</h2><p class="mut">Log in to share your Paw 360 account, or continue as a guest.</p></div>${form}</div>`;
}
async function sendReturn(body) {
  const P = st.pub;
  const d = await api('POST', `/api/public/return/${P.ret.rid}`, { rkey: P.ret.rkey, ...body });
  P.ret = { ...P.ret, contact: d.contact || P.ret.contact, ...(body.loc ? { locShared: true } : {}) };
  LS.set('pp_ret_' + P.code, P.ret);
}
async function finishReturn(body, who) {
  await sendReturn(body);
  const P = st.pub;
  P.ret = { ...P.ret, step: 'done', who };
  LS.set('pp_ret_' + P.code, P.ret);
  renderPublic();
  window.scrollTo(0, 0);
}

/* ---------- invites ---------- */
async function viewJoin(token) {
  const d = await api('GET', `/api/invites/${token}`);
  if (!d.valid) {
    app().innerHTML = `<div class="wrap stack l" style="padding-top:30px"><h1>Invite expired</h1><p>${ERR.expired}</p><a class="btn sec" href="/" data-go="/">Go home</a></div>`;
    return;
  }
  st.invite = { token, ...d };
  renderJoin();
}
function renderJoin() {
  const d = st.invite, names = d.pets.map((p) => esc(p.name)).join(', ') || 'their pet';
  const role = d.role === 'owner' ? 'a co-owner' : 'a caretaker';
  const mode = st.invite.mode || 'signup';
  app().innerHTML = `<div class="wrap stack l" style="padding-top:24px">
    <div class="card stack center"><div class="row" style="justify-content:center">${d.pets.slice(0, 4).map((p) => avatar(p, 'm')).join('') || avatar(null, 'm')}</div>
      <h1 style="font-size:26px">Join ${names}’s Paw 360</h1><p><b>${esc(d.byName)}</b> invited you to be ${role}.</p></div>
    ${st.me ? `<button class="btn big full" data-act="acceptinv">${ic('check')} Accept invite</button><p class="small mut center">You’re logged in as ${esc(st.me.user.email)}.</p>`
      : `<div class="seg" role="group"><button data-act="joinmode" data-m="signup" aria-pressed="${mode === 'signup'}">New to Paw 360</button><button data-act="joinmode" data-m="login" aria-pressed="${mode === 'login'}">I have an account</button></div>
        ${mode === 'signup' ? `<form class="stack" data-form="joinsignup">${signupFields(d.role === 'owner' ? 'owner' : 'caretaker')}<p class="err" role="alert"></p><button class="btn big full" type="submit">Create account & join</button></form>`
          : `<form class="stack" data-form="joinlogin">${loginFields()}<p class="err" role="alert"></p><button class="btn big full" type="submit">Log in & join</button></form>`}`}</div>`;
}
async function acceptInvite() {
  const r = await api('POST', `/api/invites/${st.invite.token}/accept`);
  await loadMe();
  header();
  toast('You’re in!');
  return go(r.pid ? `/pet/${r.hh}/${r.pid}` : '/', { replace: true });
}

/* ---------- account ---------- */
function viewAccount() {
  if (!st.me) return needLogin();
  const u = st.me.user;
  app().innerHTML = `<div class="wrap stack l" style="padding-top:22px"><h1>Your account</h1>
    <form class="card stack" data-form="profile"><h3>Profile</h3>
      <label class="field"><span>Name</span><input name="name" value="${esc(u.name)}" maxlength="40" autocomplete="name" required></label>
      <label class="field"><span>Phone</span><input name="phone" type="tel" value="${esc(u.phone)}" maxlength="30" autocomplete="tel"><small>Shared with an owner when you return their pet with your account.</small></label>
      <div class="field"><span>Email</span><div class="mut b">${esc(u.email)}</div></div>
      <p class="err" role="alert"></p><button class="btn" type="submit">Save</button></form>
    <div class="card stack"><h3>Account type</h3><div class="seg" role="group" aria-label="Account type"><button data-act="settype" data-type="owner" aria-pressed="${u.type === 'owner'}">Owner</button><button data-act="settype" data-type="caretaker" aria-pressed="${u.type === 'caretaker'}">Caretaker</button></div>
      <p class="small mut">Owners set up pets and tags. Caretakers join an owner’s Paw 360 by invite. Your role for each pet is set by its owner.</p></div>
    <div class="card stack" id="alerts">${alertsBlock(false)}</div>
    <div class="card stack s"><h3>Selling Paw 360 tags?</h3><p class="small mut">Program blank tags with their own links before you sell them. Customers then just scan to set up.</p><a class="btn sec" href="/maker" data-go="/maker">${ic('tags')} Program tags</a></div>
    <form class="card stack" data-form="password"><h3>Change password</h3>${pwField('current', 'Current password', 'current-password')}${pwField('next', 'New password', 'new-password')}<p class="err" role="alert"></p><button class="btn sec" type="submit">Change password</button><p class="small mut">Other phones signed in to your account will be logged out.</p></form>
    <button class="btn ghost full" data-act="logout">${ic('right-from-bracket')} Log out</button></div>`;
}

/* ---------- tag maker: program tags to sell ---------- */
async function viewMaker() {
  if (!st.me) return needLogin();
  LS.set('pp_pending', null);
  const d = await api('GET', '/api/maker/codes');
  st.maker = { ...d, state: st.maker?.state?.status === 'ok' ? st.maker.state : { status: 'idle' }, lock: !!st.maker?.lock };
  renderMaker();
}
async function refreshMaker() {
  const d = await api('GET', '/api/maker/codes');
  st.maker = { ...st.maker, ...d };
  if (location.pathname === '/maker') renderMaker();
}
const makerChip = (c) => (c.activated ? `<span class="chip ok">${ic('circle-check')} Activated</span>` : c.written ? `<span class="chip">${ic('tag')} Ready to sell</span>` : `<span class="chip amb">Not programmed</span>`);
function makerNfcCard() {
  const m = st.maker, t = m.state;
  const wait = t.status === 'wait';
  const msg = wait ? 'Hold a blank tag flat against the back of your phone…'
    : t.status === 'ok' ? `${ic('circle-check')} Tag programmed${t.locked ? ' and locked' : ''}. Take it off, then program the next one.`
    : 'Tap the button, then hold a blank tag to the back of your phone.';
  return `<div class="card stack center">
    <div class="nfcart ${wait ? 'wait' : ''}">${ic(t.status === 'ok' ? 'check' : 'tag')}</div>
    <p class="b" aria-live="polite">${msg}</p>
    ${t.status === 'ok' && t.code ? `<p class="small mut">Code ${esc(t.code)}${t.lockFailed ? ' · couldn’t lock it, try “Lock” from the list' : ''}</p>` : ''}
    ${wait ? `<button class="btn ghost" data-act="nfcstop">Cancel</button>` : `<button class="btn big full" data-act="mkwrite">${ic('wand-magic-sparkles')} Program ${m.stats.total ? 'next' : 'a'} tag</button>`}
    <label class="sw" style="text-align:left;width:100%"><span class="tx">Lock each tag after programming<br><span class="small mut" style="font-weight:600">Permanent. Stops anyone from changing the tag later.</span></span><input type="checkbox" data-mklock ${m.lock ? 'checked' : ''}></label>
    <p class="err" role="alert">${esc(t.err || '')}</p></div>`;
}
function makerLinksCard() {
  return `<div class="card stack"><h3>Program tags from this phone</h3>
    <p class="mut">${isIOS() ? 'iPhones can’t program tags from a website.' : 'This browser can’t program tags.'} Open this page in <b>Chrome on an Android phone</b> with NFC to program tags with one tap. Or make links here and write each one with the free NFC Tools app (Write → Add a record → URL/URI).</p>
    <form class="row" data-form="mkmake"><label class="sr" for="mkcount">How many links</label><select id="mkcount" name="count" style="width:auto">${[1, 5, 10, 20, 50].map((n) => `<option value="${n}" ${n === 10 ? 'selected' : ''}>${n} link${n > 1 ? 's' : ''}</option>`).join('')}</select><button class="btn sec" type="submit">Make links</button></form>
    <p class="err" role="alert"></p></div>`;
}
function renderMaker() {
  const m = st.maker, s = m.stats;
  app().innerHTML = `<div class="wrap stack l" style="padding-top:22px">
    <a class="back" href="/account" data-go="/account">${ic('chevron-left')} Account</a>
    <div><h1>Program tags to sell</h1><p class="mut">Each tag gets its own random link. Customers scan it with any phone and set it up themselves. No app needed.</p></div>
    <div class="tiles"><div class="tile">${ic('tags')}<b>${s.total}</b><span>Made</span></div><div class="tile">${ic('tag')}<b>${s.written}</b><span>Programmed</span></div><div class="tile">${ic('circle-check')}<b>${s.activated}</b><span>Activated</span></div></div>
    ${hasNFC() ? makerNfcCard() : makerLinksCard()}
    <div class="card"><div class="hd"><h3>Your tags</h3>${m.codes.some((c) => !c.activated) ? `<a class="btn sm sec" href="/maker/print" data-go="/maker/print">${ic('print')} QR sheet</a>` : ''}</div>
      ${m.codes.length ? `<div class="list">${m.codes.map((c) => `<div class="li"><div class="tx"><div class="t1" style="font-family:ui-monospace,Menlo,monospace;font-size:15px">${esc(c.code)}</div><div class="t2">${makerChip(c)}${c.locked ? ` <span class="chip">${ic('lock')} Locked</span>` : ''}</div></div>
          <button class="x" data-act="copy" data-text="${esc(tagUrl(c.code))}" aria-label="Copy link for ${esc(c.code)}">${ic('copy')}</button>
          ${!c.written && !c.activated ? `<button class="btn sm sec" data-act="mkdone" data-code="${esc(c.code)}">Done</button>` : ''}
          ${!c.activated ? `<button class="x" data-act="mkdel" data-code="${esc(c.code)}" aria-label="Delete ${esc(c.code)}">${ic('trash-can')}</button>` : ''}</div>`).join('')}</div>
        ${s.total > m.codes.length ? `<p class="small mut">Showing the newest ${m.codes.length} of ${s.total}.</p>` : ''}` : `<p class="mut">No tags yet. Program your first one above.</p>`}</div>
    <div class="card soft stack s"><h3>Tips</h3><ul style="margin:0;padding-left:20px;display:grid;gap:6px">
      <li>Use <b>NTAG213, NTAG215 or NTAG216</b> tags. They work with iPhone and Android. Avoid MIFARE Classic.</li>
      <li>Program each tag before sealing it into the print, and keep metal away from it.</li>
      <li>Test a tag by scanning it with your phone while logged in here: you’ll see “This tag works”.</li>
      <li>“Activated” means a customer has set the tag up for their pet.</li></ul></div></div>`;
}
async function viewMakerPrint() {
  if (!st.me) return needLogin();
  const d = await api('GET', '/api/maker/codes');
  const list = d.codes.filter((c) => !c.activated);
  app().innerHTML = `<div class="wrap stack" style="padding-top:18px"><div class="noprint stack s"><a class="back" href="/maker" data-go="/maker">${ic('chevron-left')} Program tags</a><h1>QR sheet</h1><p class="mut">One QR code per unsold tag. Print it to make backup stickers or cards for phones without NFC.</p><button class="btn" data-act="print">${ic('print')} Print</button></div>
    ${list.length ? `<div class="qrgrid">${list.map((c) => `<figure class="qrcell"><div class="qr" data-qr="${esc(tagUrl(c.code))}"></div><figcaption>${esc(c.code)}</figcaption></figure>`).join('')}</div>` : `<p class="empty">No unsold tags to print.</p>`}</div>`;
  try {
    await loadQR();
    $$('[data-qr]').forEach((el) => { const q = qrcode(0, 'M'); q.addData(el.dataset.qr); q.make(); el.innerHTML = q.createSvgTag({ cellSize: 4, margin: 1, scalable: true }); });
  } catch { toast('The QR codes couldn’t load. Check your connection and try again.'); }
}

/* ---------- forms ---------- */
const FORMS = {
  async login(f, fd) { await doLogin(fd); go(safeNext(f.dataset.next) || '/', { replace: true }); },
  async signup(f, fd) { await doSignup(fd); go(safeNext(f.dataset.next) || (fd.get('type') === 'owner' ? '/setup' : '/'), { replace: true }); },
  async setup1(f, fd) { const n = String(fd.get('dog') || '').trim(); if (!n) throw { code: 'need_dog' }; await createDog(n, f); },
  async setup1new(f, fd) {
    const type = fd.get('type'), n = String(fd.get('dog') || '').trim();
    if (type === 'owner' && !n) throw { code: 'need_dog' };
    await doSignup(fd);
    if (type === 'caretaker') { putSetup(null); await go('/', { replace: true }); toast('Account created. Open the owner’s invite link to see their pet.'); return; }
    await createDog(n, f);
  },
  async setup3(f) {
    const { hh, pid } = f.dataset;
    await api('PATCH', `/api/pets/${hh}/${pid}`, readPetForm(f));
    putSetup(null);
    await go(`/pet/${hh}/${pid}`, { replace: true });
    toast('All set! The tag is live.');
  },
  async editpet(f) {
    const { hh, pid } = f.dataset;
    await api('PATCH', `/api/pets/${hh}/${pid}`, readPetForm(f));
    toast('Saved');
    history.length > 1 ? history.back() : go(`/pet/${hh}/${pid}`, { replace: true });
  },
  async lost(f, fd) {
    await api('POST', pp() + '/status', { status: 'lost', msg: fd.get('msg'), reward: fd.get('reward') });
    closeSheet();
    await refreshPet(true);
    toast('Lost mode is on');
  },
  async logmeal(f, fd) { closeSheet(); await addLog('meal', { amount: fd.get('amount'), note: fd.get('note') }); },
  async logmeds(f, fd) { closeSheet(); await addLog('meds', { med: fd.get('med'), note: fd.get('note') }); },
  async lognote(f, fd) { const t = String(fd.get('note') || '').trim(); if (!t) return closeSheet(); closeSheet(); await addLog('note', { note: t }); },
  async walkend(f, fd) { closeSheet(); await api('POST', pp() + '/walk', { action: 'end', day: dayKey(), note: fd.get('note'), id: rnd(12) }); st.day = dayKey(); await refreshPet(true); toast('Walk logged'); },
  async tagname(f, fd) { await api('PATCH', `/api/tags/${f.dataset.code}`, { label: fd.get('label') }); closeSheet(); await refreshPet(true); },
  async retshare(f, fd) { await finishReturn({ share: true, msg: fd.get('msg') }, st.me.user.name); },
  async retlogin(f, fd) { if (!st.me) await doLogin(fd); await finishReturn({ share: true, msg: fd.get('msg') }, st.me.user.name); },
  async retsignup(f, fd) { if (!st.me) await doSignup(fd); await finishReturn({ share: true, msg: fd.get('msg') }, st.me.user.name); },
  async retguest(f, fd) {
    const g = { name: fd.get('name'), phone: fd.get('phone'), msg: fd.get('msg') };
    if (!String(g.name).trim() && !String(g.phone).trim()) throw { code: 'need_contact' };
    await finishReturn({ guest: g }, g.name);
  },
  async joinsignup(f, fd) { if (!st.me) await doSignup(fd); await acceptInvite(); },
  async joinlogin(f, fd) { if (!st.me) await doLogin(fd); await acceptInvite(); },
  async pasteinvite(f, fd) {
    const m = String(fd.get('link') || '').match(/\/join\/([A-Za-z0-9_-]{20,100})/);
    if (!m) throw { code: 'expired' };
    go('/join/' + m[1]);
  },
  async profile(f, fd) { const d = await api('PATCH', '/api/me', { name: fd.get('name'), phone: fd.get('phone') }); st.me.user = d.user; header(); toast('Saved'); },
  async mkmake(f, fd) { await api('POST', '/api/maker/codes', { count: Number(fd.get('count')) || 1 }); await refreshMaker(); toast('Links made. Copy each one into NFC Tools.'); },
  async password(f, fd) { await api('POST', '/api/me/password', { current: fd.get('current'), next: fd.get('next') }); f.reset(); toast('Password changed'); },
};

/* ---------- actions ---------- */
async function busy(btn, fn) {
  if (btn.disabled) return;
  const t = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = '<span class="spin"></span>';
  try { await fn(); } finally { if (btn.isConnected) { btn.disabled = false; btn.innerHTML = t; } }
}
const ACTS = {
  close: () => closeSheet(),
  reload: () => route(),
  back: () => (history.length > 1 ? history.back() : go('/')),
  tab: (b) => showTab(Number(b.dataset.i)),
  pwtoggle(b) { const i = b.parentElement.querySelector('input'); const show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.innerHTML = ic(show ? 'eye-slash' : 'eye'); b.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); },
  copy: async (b) => { await navigator.clipboard.writeText(b.dataset.text); toast('Copied'); },
  rmphoto(b) { const f = b.closest('form'); const i = f.querySelector('input[data-photo]'); i._data = null; f.querySelector('[data-photo-prev]').innerHTML = avatar(null, 'm'); b.remove(); },
  async settype(b) {
    await busy(b, async () => {
      const d = await api('PATCH', '/api/me', { type: b.dataset.type });
      st.me.user = d.user;
      if (b.dataset.then === 'setup') return renderSetup(getSetup() || { step: 1 });
      route();
    });
  },
  async logout(b) {
    await busy(b, async () => {
      await disablePush().catch(() => {});
      await api('POST', '/api/auth/logout').catch(() => {});
      setTok(null);
      st.me = null;
      go('/', { replace: true });
    });
  },
  async pushon(b) {
    try { await enablePush(); toast('Alerts are on for this phone'); } catch (e) { toast(errMsg(e)); }
    if (st.pet) renderPanes();
    const box = $('#alerts');
    if (box) box.innerHTML = alertsBlock(false);
  },
  async pushoff() { await disablePush(); const box = $('#alerts'); if (box) box.innerHTML = alertsBlock(false); toast('Alerts are off for this phone'); },
  async pushtest(b) { await busy(b, async () => { const r = await api('POST', '/api/push/test'); toast(r.sent ? 'Test alert sent' : 'Couldn’t reach this phone. Turn alerts off and on again.'); }); },
  async setupnext(b) { LS.set('pp_pending', null); putSetup({ ...getSetup(), step: 3 }); window.scrollTo(0, 0); await busy(b, () => renderSetup(getSetup())); },

  /* tag maker */
  print: () => window.print(),
  async mkwrite() {
    const m = st.maker;
    m.state = { status: 'wait' };
    renderMaker();
    let code = null;
    try {
      code = (await api('POST', '/api/maker/codes', { count: 1 })).codes[0].code;
      st.nfcAbort = new AbortController();
      const r = new NDEFReader();
      await r.write({ records: [{ recordType: 'url', data: tagUrl(code) }] }, { signal: st.nfcAbort.signal });
      let locked = false;
      if (m.lock) { try { await r.makeReadOnly({ signal: st.nfcAbort.signal }); locked = true; } catch {} }
      await api('PATCH', `/api/maker/codes/${code}`, { written: true, locked });
      m.state = { status: 'ok', code, locked, lockFailed: m.lock && !locked };
    } catch (e) {
      if (code) await api('DELETE', `/api/maker/codes/${code}`).catch(() => {});
      m.state = { status: 'idle', err: nfcErr(e) };
    }
    await refreshMaker().catch(() => renderMaker());
  },
  async mkdone(b) { await busy(b, async () => { await api('PATCH', `/api/maker/codes/${b.dataset.code}`, { written: true }); await refreshMaker(); }); },
  async mkdel(b) {
    if (!confirm(`Delete tag ${b.dataset.code}? Only do this if it isn’t on a tag, or you’ll reprogram that tag.`)) return;
    await busy(b, async () => { await api('DELETE', `/api/maker/codes/${b.dataset.code}`); await refreshMaker(); });
  },

  /* tag programming */
  tagmode(b) {
    const c = st.tagctx;
    st.tagset = { ...st.tagset, mode: b.dataset.mode, msg: '' };
    if (b.dataset.mode === 'pre') armPending();
    if (b.dataset.mode === 'blank' && !st.tagset.code) {
      const code = rnd(10);
      st.tagset.code = code;
      api('PUT', `/api/tags/${code}`, { hh: c.hh, pid: c.pid, written: false, label: 'Collar tag' }).then(() => st.fit?.(), (e) => { st.tagset = { ...st.tagset, code: null, msg: errMsg(e) }; renderTagset(); });
    }
    renderTagset();
  },
  async blankdone(b) {
    await busy(b, async () => { await api('PATCH', `/api/tags/${st.tagset.code}`, { written: true }); });
    await tagLinked();
  },
  nfcstop() { st.nfcAbort?.abort(); },
  async nfcwrite() {
    const c = st.tagctx, code = rnd(10);
    st.tagset = { ...st.tagset, status: 'wait', msg: '' };
    renderTagset();
    let reserved = false;
    try {
      await api('PUT', `/api/tags/${code}`, { hh: c.hh, pid: c.pid, written: false, label: 'Collar tag' });
      reserved = true;
      st.nfcAbort = new AbortController();
      await new NDEFReader().write({ records: [{ recordType: 'url', data: tagUrl(code) }] }, { signal: st.nfcAbort.signal });
      await api('PATCH', `/api/tags/${code}`, { written: true });
      await tagLinked();
    } catch (e) {
      if (reserved) api('DELETE', `/api/tags/${code}`).catch(() => {});
      st.tagset = { ...st.tagset, status: 'idle', msg: nfcErr(e) };
      renderTagset();
    }
  },
  async linkhere(b) {
    await busy(b, async () => {
      await api('PUT', `/api/tags/${b.dataset.code}`, { hh: b.dataset.hh, pid: b.dataset.pid, written: true, label: 'Collar tag' });
      toast('Tag linked');
      go(`/pet/${b.dataset.hh}/${b.dataset.pid}`, { replace: true });
    });
  },

  /* owner actions */
  lostsheet() {
    const p = st.pet.pet, on = p.lost?.on;
    openSheet(`${sheetHead(on ? 'Lost mode message' : `Report ${esc(p.name)} lost`)}
      ${on ? '' : `<p>Anyone who scans ${esc(p.name)}’s tag will first see: <b>“The owner has reported this ${kind(p)} missing.”</b> Their location is logged and you get an alert.</p>`}
      <form class="stack" data-form="lost"><label class="field"><span>Message for finders <span class="mut">(optional)</span></span><textarea name="msg" maxlength="300" placeholder="e.g. Scared of strangers. Please call, don’t chase.">${esc(p.lost?.msg || '')}</textarea></label>
      <label class="field"><span>Reward <span class="mut">(optional)</span></span><input name="reward" maxlength="60" value="${esc(p.lost?.reward || '')}"></label>
      <p class="err" role="alert"></p><button class="btn big red full" type="submit">${on ? 'Save' : `${ic('triangle-exclamation')} Turn on lost mode`}</button></form>`);
  },
  async home(b) {
    const n = st.pet.pet.name;
    if (!confirm(`Mark ${n} as home safe? This turns off lost mode and ends any return.`)) return;
    await busy(b, async () => { await api('POST', pp() + '/status', { status: 'home' }); await refreshPet(true); toast(`Welcome home, ${n}!`); });
  },
  addtag() {
    const d = st.pet;
    st.tagctx = { hh: d.hh, pid: d.pet.id, name: d.pet.name, wizard: false };
    st.tagset = { pid: d.pet.id };
    armPending();
    openSheet(`${sheetHead('Add a tag')}<div id="tagset">${tagSetupHTML()}</div>`);
  },
  tagmenu(b) {
    const t = st.pet.tags.find((x) => x.id === b.dataset.code);
    if (!t) return;
    const c = esc(t.id);
    openSheet(`${sheetHead(esc(t.label || 'Tag'))}
      <form class="row" data-form="tagname" data-code="${c}"><input name="label" value="${esc(t.label || '')}" maxlength="40" aria-label="Tag name" placeholder="e.g. Collar tag"><button class="btn sec" type="submit">Rename</button></form>
      <div class="qr" id="qrbox"><span class="spin"></span></div>
      <div class="copy"><code>${esc(tagUrl(t.id))}</code><button class="btn sm sec" data-act="copy" data-text="${esc(tagUrl(t.id))}">Copy</button></div>
      <p class="small mut center">Print this QR code as a backup for phones without NFC.</p>
      ${hasNFC() ? `<button class="btn sec full" data-act="rewrite" data-code="${c}">${ic('wand-magic-sparkles')} Write this tag again</button>${t.locked ? '' : `<button class="btn ghost full" data-act="locktag" data-code="${c}">${ic('lock')} Lock tag so no one can change it</button>`}` : ''}
      <button class="btn ghost full" style="color:var(--red)" data-act="unlink" data-code="${c}">${ic('link-slash')} Unlink this tag</button>`);
    loadQR().then(() => { const q = qrcode(0, 'M'); q.addData(tagUrl(t.id)); q.make(); const box = $('#qrbox'); if (box) box.innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); }, () => { const box = $('#qrbox'); if (box) box.remove(); });
  },
  async rewrite(b) {
    await busy(b, async () => {
      try { await new NDEFReader().write({ records: [{ recordType: 'url', data: tagUrl(b.dataset.code) }] }); } catch (e) { const m = nfcErr(e); if (m) throw Object.assign(new Error(m), { code: 'nfc', nfc: m }); return; }
      await api('PATCH', `/api/tags/${b.dataset.code}`, { written: true });
      closeSheet();
      await refreshPet(true);
      toast('Tag written');
    }).catch((e) => toast(e.nfc || errMsg(e)));
  },
  async locktag(b) {
    if (!confirm('Locking is permanent. The tag can never be rewritten, by you or anyone else. Lock it?')) return;
    await busy(b, async () => {
      toast('Hold the tag to the back of your phone…');
      try { await new NDEFReader().makeReadOnly(); } catch (e) { const m = nfcErr(e); if (m) throw Object.assign(new Error(m), { nfc: m }); return; }
      await api('PATCH', `/api/tags/${b.dataset.code}`, { locked: true });
      closeSheet();
      await refreshPet(true);
      toast('Tag locked');
    }).catch((e) => toast(e.nfc || errMsg(e)));
  },
  async unlink(b) {
    if (!confirm('Unlink this tag? Scanning it will no longer open this pet’s page.')) return;
    await busy(b, async () => { await api('DELETE', `/api/tags/${b.dataset.code}`); closeSheet(); await refreshPet(true); toast('Tag unlinked'); });
  },
  async invite(b) {
    const d = st.pet, role = b.dataset.role;
    await busy(b, async () => {
      const r = await api('POST', `/api/homes/${d.hh}/invites`, { role });
      const url = `${location.origin}/join/${r.token}`;
      const who = role === 'owner' ? 'co-owner' : 'caretaker';
      openSheet(`${sheetHead(`Invite a ${who}`)}<p>Send this link to your ${who}. It works once and expires in 7 days.</p>
        <div class="copy"><code>${esc(url)}</code></div>
        <div class="btns"><button class="btn" data-act="shareinv" data-url="${esc(url)}" data-who="${who}">${ic('share-nodes')} Share link</button><button class="btn sec" data-act="copy" data-text="${esc(url)}">Copy</button></div>`);
    });
  },
  shareinv: (b) => share('Paw 360 invite', `Join ${st.pet.pet.name}’s Paw 360 as a ${b.dataset.who}:`, b.dataset.url),
  async rmmember(b) {
    if (!confirm(`Remove ${b.dataset.name}? They’ll lose access right away.`)) return;
    await busy(b, async () => { await api('DELETE', `/api/homes/${st.pet.hh}/members/${b.dataset.uid}`); await refreshPet(true); toast('Removed'); });
  },
  async leave(b) {
    if (!confirm(`Leave ${st.pet.pet.name}’s Paw 360? You’ll need a new invite to come back.`)) return;
    await busy(b, async () => { await api('DELETE', `/api/homes/${st.pet.hh}/members/${st.me.user.uid}`); await loadMe(); go('/', { replace: true, state: { stay: true } }); });
  },
  async delpet(b) {
    const n = st.pet.pet.name;
    if (!confirm(`Delete ${n}’s profile, logs and tag links for everyone? This can’t be undone.`)) return;
    await busy(b, async () => { await api('DELETE', pp()); await loadMe(); go('/', { replace: true, state: { stay: true } }); toast(`${n}’s profile was deleted`); });
  },

  /* caretaker actions */
  log(b) {
    const t = b.dataset.t, p = st.pet.pet, n = esc(p.name);
    if (t === 'meal') {
      return openSheet(`${sheetHead(`Log a meal for ${n}`)}${recentWarn('meal', 3)}<form class="stack" data-form="logmeal">
        <div class="types" style="grid-template-columns:repeat(3,1fr)">${['Full meal', 'Half', 'Snack'].map((x, i) => `<label class="type" style="text-align:center"><input type="radio" name="amount" value="${x}" ${i ? '' : 'checked'}><b>${x}</b></label>`).join('')}</div>
        <label class="field"><span>Note <span class="mut">(optional)</span></span><input name="note" maxlength="500" placeholder="e.g. Ate slowly"></label><button class="btn big full" type="submit">${ic('bowl-food')} Log meal</button></form>`);
    }
    if (t === 'meds') {
      const med = String(p.meds || '').split('\n')[0].slice(0, 80);
      return openSheet(`${sheetHead(`Log meds for ${n}`)}${recentWarn('meds', 4)}<form class="stack" data-form="logmeds">
        <label class="field"><span>Medication</span><input name="med" maxlength="80" value="${esc(med)}" placeholder="Name and dose"></label>
        <label class="field"><span>Note <span class="mut">(optional)</span></span><input name="note" maxlength="500"></label><button class="btn big full" type="submit">${ic('pills')} Log meds</button></form>`);
    }
    if (t === 'note') return openSheet(`${sheetHead('Add a note')}<form class="stack" data-form="lognote"><textarea name="note" maxlength="500" placeholder="Anything the owner should know"></textarea><button class="btn big full" type="submit">Save note</button></form>`);
    return busy(b, () => addLog(t));
  },
  async walkstart(b) { await busy(b, async () => { await api('POST', pp() + '/walk', { action: 'start' }); await refreshPet(true); toast('Walk started'); }); },
  walkend() { openSheet(`${sheetHead('End walk')}<form class="stack" data-form="walkend"><p>Walk time: <b data-walk="${st.pet.pet.walk?.start || Date.now()}"></b></p><label class="field"><span>Note <span class="mut">(optional)</span></span><input name="note" maxlength="500" placeholder="e.g. Pee and poop, met a friend"></label><button class="btn big ok full" type="submit">${ic('flag-checkered')} Log walk</button></form>`); tickWalk(); },
  async walkcancel(b) { if (!confirm('Cancel this walk without logging it?')) return; await busy(b, async () => { await api('POST', pp() + '/walk', { action: 'cancel' }); await refreshPet(true); }); },
  day(b) { st.day = b.dataset.day; $('#pane1').innerHTML = carePane(st.pet); tickWalk(); st.fit?.(); },
  async dellog(b) {
    if (!confirm('Delete this entry?')) return;
    await busy(b, async () => { await api('DELETE', `${pp()}/log/${b.dataset.day}/${b.dataset.eid}`); await refreshPet(true); });
  },
  report() {
    const d = st.pet, p = d.pet, day = st.day || dayKey();
    const list = dayEntries(d, day).reverse();
    const lines = list.map((e) => `• ${clock(e.at)}  ${entryText(e).replace(/&[^;]+;/g, (x) => ({ '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" }[x] || x))}, ${e.who}${e.note ? ' — ' + e.note : ''}`);
    const text = `Paw 360 report for ${p.name}, ${dayLabel(day)}\n${lines.length ? lines.join('\n') : 'Nothing logged.'}`;
    share(`${p.name}’s report`, text);
  },

  /* public page */
  async shareloc(b) {
    await busy(b, async () => {
      const r = await getLoc();
      if (!r.loc) { toast(r.err === 'denied' ? 'Location is blocked. Allow it in your browser settings.' : 'Couldn’t get your location. Try again.'); return; }
      await postScan(r.loc);
      st.pub.loc = { state: 'ok', loc: r.loc };
      renderPublic();
    });
  },
  async startreturn(b) {
    const P = st.pub;
    if (P.preview) return;
    await busy(b, async () => {
      let loc = P.loc?.loc || null;
      if (!loc) { const r = await getLoc(); loc = r.loc || null; }
      const d = await api('POST', `/api/public/tag/${P.code}/return`, loc ? { loc } : {});
      P.ret = { rid: d.rid, rkey: d.rkey, contact: d.contact, step: 'who', locShared: !!loc, at: Date.now() };
      LS.set('pp_ret_' + P.code, P.ret);
    });
    if (P.ret) { renderPublic(); window.scrollTo(0, 0); }
  },
  async retloc(b) {
    await busy(b, async () => {
      const r = await getLoc();
      if (!r.loc) { toast(r.err === 'denied' ? 'Location is blocked. Allow it in your browser settings.' : 'Couldn’t get your location. Try again.'); return; }
      await sendReturn({ loc: r.loc });
    });
    renderPublic();
  },
  retmode(b) { st.pub.mode = b.dataset.m; renderPublic(); $('form[data-form] input, form[data-form] textarea')?.focus(); },
  joinmode(b) { st.invite.mode = b.dataset.m; renderJoin(); },
  async acceptinv(b) { await busy(b, acceptInvite); },
};

/* ---------- events ---------- */
document.addEventListener('click', async (e) => {
  const g = e.target.closest('[data-go]');
  if (g && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
    e.preventDefault();
    go(g.dataset.go, { state: g.dataset.stay ? { stay: true } : {} });
    return;
  }
  const a = e.target.closest('[data-act]');
  if (!a || a.disabled) return;
  const fn = ACTS[a.dataset.act];
  if (!fn) return;
  e.preventDefault();
  try { await fn(a, e); } catch (err) { console.error(err); toast(errMsg(err)); }
});
document.addEventListener('submit', async (e) => {
  const f = e.target.closest('form[data-form]');
  if (!f) return;
  e.preventDefault();
  const fn = FORMS[f.dataset.form];
  if (!fn) return;
  const btn = f.querySelector('[type=submit]'), err = f.querySelector('.err');
  if (btn?.disabled) return;
  if (err) err.textContent = '';
  const t = btn?.innerHTML;
  if (btn) { btn.disabled = true; btn.innerHTML = '<span class="spin"></span>'; }
  try { await fn(f, new FormData(f)); } catch (x) {
    console.error(x);
    if (err && err.isConnected) err.textContent = errMsg(x); else toast(errMsg(x));
  } finally { if (btn && btn.isConnected) { btn.disabled = false; btn.innerHTML = t; } }
});
document.addEventListener('change', async (e) => {
  const t = e.target;
  if (t.matches('input[data-photo]') && t.files?.[0]) {
    try {
      t._data = await resizePhoto(t.files[0]);
      const prev = t.closest('form').querySelector('[data-photo-prev]');
      if (prev) prev.innerHTML = `<img class="av m" src="${t._data}" alt="">`;
    } catch { toast('That photo couldn’t be used. Try another.'); }
    return;
  }
  if (t.matches('input[data-mklock]')) { st.maker.lock = t.checked; return; }
  if (t.matches('input[data-show]') || t.matches('input[data-alertscan]')) {
    const body = t.dataset.show ? { show: { [t.dataset.show]: t.checked } } : { alerts: { scan: t.checked } };
    try { await api('PATCH', pp(), body); toast('Saved'); refreshPet(true); } catch (x) { t.checked = !t.checked; toast(errMsg(x)); }
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('.scrim')) closeSheet();
  if (e.target.matches?.('#tabs [role=tab]') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
    const i = e.key === 'ArrowRight' ? 1 : 0;
    showTab(i);
    $('#tab' + i).focus();
  }
});
document.addEventListener('visibilitychange', () => { if (!document.hidden && st.pet) refreshPet(); });
window.addEventListener('popstate', () => route());
window.addEventListener('resize', () => { const tr = $('#track'); if (tr && st.tabIndex) { tr.scrollLeft = st.tabIndex() * tr.clientWidth; st.fit?.(); } });

/* ---------- start ---------- */
(function boot() {
  for (const href of ['https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&family=Nunito+Sans:wght@400;600;700;800&display=swap', 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css']) {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = href;
    document.head.appendChild(l);
  }
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').then((r) => { st.swReg = r; }, () => {});
  pushStatus().then((s) => { st.push = s; });
  route().then(() => { if (tok()) syncPush(); });
})();
