import { DurableObject } from "cloudflare:workers";
import { handle } from "./api.js";

/* All PAWPORT data lives in one SQLite-backed Durable Object: strongly consistent,
   works on the Workers Free plan, and needs no database IDs in the config. */
export class PawportStore extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    const sql = ctx.storage.sql;
    sql.exec("CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT NOT NULL, ver INTEGER NOT NULL)");
    const row = (k) => sql.exec("SELECT v, ver FROM kv WHERE k = ?", k).toArray()[0] || null;
    this.store = {
      async get(k) { const r = row(k); return r ? JSON.parse(r.v) : null; },
      async getWithMetadata(k) { const r = row(k); return r ? { data: JSON.parse(r.v), etag: String(r.ver), metadata: {} } : null; },
      async setJSON(k, val, o = {}) {
        const r = row(k);
        if (o.onlyIfNew && r) return { modified: false };
        if (o.onlyIfMatch && (!r || String(r.ver) !== o.onlyIfMatch)) return { modified: false };
        const ver = (r ? r.ver : 0) + 1;
        sql.exec("INSERT INTO kv (k, v, ver) VALUES (?, ?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v, ver = excluded.ver", k, JSON.stringify(val), ver);
        return { modified: true, etag: String(ver) };
      },
      async list({ prefix = "" } = {}) {
        const rows = sql.exec("SELECT k, ver FROM kv WHERE k >= ? AND k < ? ORDER BY k", prefix, prefix + "\uffff").toArray();
        return { blobs: rows.map((r) => ({ key: r.k, etag: String(r.ver) })), directories: [] };
      },
      async delete(k) { sql.exec("DELETE FROM kv WHERE k = ?", k); },
      async deleteRange(lo, hi) { sql.exec("DELETE FROM kv WHERE k >= ? AND k < ?", lo, hi); },
    };
  }
  async fetch(request) {
    return handle(request, { ip: request.headers.get("x-pp-ip") || "" }, this.store);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) {
      const headers = new Headers(request.headers);
      headers.set("x-pp-ip", request.headers.get("cf-connecting-ip") || "");
      const stub = env.STORE.get(env.STORE.idFromName("pawport"));
      return stub.fetch(new Request(request, { headers }));
    }
    return env.ASSETS.fetch(request);
  },
};
