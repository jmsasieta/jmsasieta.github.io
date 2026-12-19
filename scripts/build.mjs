import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "dist");
const origin = "https://jmsasieta.github.io";
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
for (const name of ["index.html", "styles.css", "app.js", "data", "assets"]) {
  cpSync(resolve(root, name), resolve(dist, name), { recursive: true });
}
const artworks = JSON.parse(readFileSync(resolve(root, "data/artworks.json"), "utf8"));
const images = artworks.map((work) => `    <image:image><image:loc>${new URL(work.image, `${origin}/`).href}</image:loc></image:image>`).join("\n");
writeFileSync(resolve(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${origin}/</loc>
${images}
  </url>
</urlset>
`);
writeFileSync(resolve(dist, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
console.log(`Built static site in ${dist}`);
