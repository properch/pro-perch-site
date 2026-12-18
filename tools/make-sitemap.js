// Генератор sitemap.xml.  Запуск:  node tools/make-sitemap.js https://ТВІЙ-НІК.github.io/НАЗВА-РЕПО
// Додає головну сторінку і сторінку кожної водойми з js/data.js
const fs = require("fs"), path = require("path"), vm = require("vm");
const base = (process.argv[2] || "https://USERNAME.github.io/REPO").replace(/\/+$/, "");
const root = path.join(__dirname, "..");
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "js/data.js"), "utf8"), ctx);
const today = new Date().toISOString().slice(0, 10);
const urls = [{ loc: base + "/", pr: "1.0" }].concat(
  ctx.window.SITE.waters.map((w) => ({ loc: base + "/water.html?id=" + encodeURIComponent(w.id), pr: "0.8" }))
);
const esc = (s) => s.replace(/&/g, "&amp;");
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => `  <url>\n    <loc>${esc(u.loc)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${u.pr}</priority>\n  </url>`).join("\n") + "\n</urlset>\n";
fs.writeFileSync(path.join(root, "sitemap.xml"), xml);
fs.writeFileSync(path.join(root, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
console.log("sitemap.xml: " + urls.length + " URL, base = " + base);
