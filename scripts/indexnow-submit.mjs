// IndexNow: submit ONLY added, updated or deleted URLs, once, when changed.
// Do not dump the whole sitemap or resubmit unchanged URLs (spam risk).
// Usage: node scripts/indexnow-submit.mjs https://blog.budutech.app/blog/articles/example
// Key file must be live at https://<host>/<key>.txt (root, preferred option).
const KEY = 'b148ff4eafdec5180fcbc95dff8d37e2';
const urlList = process.argv.slice(2);
if (!urlList.length) { console.error('Pass changed URLs only.'); process.exit(1); }
const host = new URL(urlList[0]).host;
if (!urlList.every((u) => new URL(u).host === host)) { console.error('All URLs must share one host.'); process.exit(1); }
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key: KEY, keyLocation: `https://${host}/${KEY}.txt`, urlList }),
});
console.log(host, 'submitted', urlList.length, 'changed URLs, IndexNow status', res.status);
if (![200, 202].includes(res.status)) process.exit(1);
