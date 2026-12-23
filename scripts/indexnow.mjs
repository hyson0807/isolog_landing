// Tells Bing, Yandex, Naver and other IndexNow engines which pages changed.
// Google does not use IndexNow. Run after a deploy is live:
//   npm run seo:indexnow              pages whose sitemap lastmod is the newest date
//   npm run seo:indexnow -- --all     every page in the sitemap
const SITE = "https://isolog.app";
const KEY = "5cd21692399a2ab1b61772597ae691ff"; // public by design: served at /<key>.txt

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map(([, loc, date]) => ({ loc, date }));
const newest = urls.map((u) => u.date).sort().at(-1);
const urlList = urls.filter((u) => process.argv.includes("--all") || u.date === newest).map((u) => u.loc);

const key = await fetch(`${SITE}/${KEY}.txt`);
if (!key.ok || (await key.text()).trim() !== KEY) throw new Error("Key file is not live yet. Deploy first.");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: "isolog.app", key: KEY, urlList }),
});
console.log(`${res.status} ${res.statusText}: ${urlList.length} URLs`);
if (!res.ok) process.exitCode = 1;
