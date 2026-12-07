/* 旅程手帳 service worker：App 本體離線可用；看過的地圖圖磚存起來（上限約 3000 張） */
const VER = "tripbook-v7";
const TILES = "tripbook-tiles";
const SHELL = ["./", "./index.html", "./app.js", "./style.css", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-180.png",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css", "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"];
const LIVE = /(open-meteo\.com|photon\.komoot\.io|overpass|transitous\.org|routing\.openstreetmap\.de)/;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VER).then(c => Promise.all(SHELL.map(u => c.add(new Request(u, { mode: u.startsWith("http") ? "cors" : "same-origin" })).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER && k !== TILES).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
let trimming = false;
async function trimTiles() {
  if (trimming) return; trimming = true;
  try { const c = await caches.open(TILES), ks = await c.keys(); if (ks.length > 3000) await Promise.all(ks.slice(0, ks.length - 2500).map(k => c.delete(k))); } finally { trimming = false; }
}
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (LIVE.test(u.hostname)) return; // 即時資料：直接走網路，App 自己處理離線
  if (u.hostname === "tile.openstreetmap.org") {
    e.respondWith(caches.open(TILES).then(async c => {
      const hit = await c.match(r); if (hit) return hit;
      try { const res = await fetch(r); if (res.ok) { c.put(r, res.clone()); if (Math.random() < .05) trimTiles(); } return res; }
      catch (err) { return new Response("", { status: 504 }); }
    }));
    return;
  }
  if (r.mode === "navigate") {
    e.respondWith(fetch(r, { cache: "no-cache" }).then(res => { const cp = res.clone(); caches.open(VER).then(c => c.put("./index.html", cp)); return res; })
      .catch(() => caches.match("./index.html", { ignoreSearch: true })));
    return;
  }
  // App 自己的檔案：有網路就拿最新版，沒網路用快取
  if (u.origin === location.origin) {
    e.respondWith(caches.open(VER).then(c => fetch(r, { cache: "no-cache" }).then(res => { if (res.ok) c.put(r, res.clone()); return res; })
      .catch(async () => (await c.match(r, { ignoreSearch: true })) || new Response("", { status: 504 }))));
    return;
  }
  // Leaflet、字型：先用快取，背景更新
  e.respondWith(caches.open(VER).then(async c => {
    const hit = await c.match(r, { ignoreSearch: u.origin === location.origin });
    const net = fetch(r).then(res => { if (res.ok || res.type === "opaque") c.put(r, res.clone()); return res; }).catch(() => hit || new Response("", { status: 504 }));
    return hit || net;
  }));
});
