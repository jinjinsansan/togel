import w from "./.open-next/worker.js";
export * from "./.open-next/worker.js";
// Cloudflare Workers の入口。試し置きの住所 (workers.dev) だけ検索に出さない
export default { async fetch(q, e, c) {
  const r = await w.fetch(q, e, c);
  if (!new URL(q.url).hostname.endsWith(".workers.dev")) return r;
  const x = new Response(r.body, r); x.headers.set("X-Robots-Tag", "noindex, nofollow"); return x;
} };
