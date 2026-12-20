import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { artworkPaths, buildArtworkPages } from "./build-artwork-pages.mjs";

const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "dist");
const origin = "https://jmsasieta.github.io";
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
for (const name of ["index.html", "styles.css", "detail.css", "app.js", "analytics.js", "data", "assets"]) {
  cpSync(resolve(root, name), resolve(dist, name), { recursive: true });
}
const artworks = JSON.parse(readFileSync(resolve(root, "data/artworks.json"), "utf8"));
const pages = buildArtworkPages();
const images = artworks.map((work) => `    <image:image><image:loc>${origin}/${work.image}</image:loc></image:image>`).join("\n");
const artworkEntries = artworks.flatMap((work) => Object.entries(artworkPaths[work.id]).map(([language, path]) => {
  const alternates = Object.entries(artworkPaths[work.id]).map(([other, otherPath]) =>
    `    <xhtml:link rel="alternate" hreflang="${other}" href="${origin}/${otherPath}" />`
  ).join("\n");
  return `  <url>
    <loc>${origin}/${path}</loc>
${alternates}
    <image:image><image:loc>${origin}/${work.image}</image:loc></image:image>
  </url>`;
})).join("\n");
writeFileSync(resolve(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${origin}/</loc>
${images}
  </url>
${artworkEntries}
</urlset>
`);
writeFileSync(resolve(dist, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
writeFileSync(resolve(dist, ".nojekyll"), "");
console.log(`Built homepage and ${pages} artwork pages in ${dist}`);
