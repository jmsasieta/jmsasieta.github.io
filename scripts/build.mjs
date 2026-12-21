import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { artworkPaths, buildArtworkPages } from "./build-artwork-pages.mjs";

const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "dist");
const origin = "https://jmsasieta.github.io";
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
for (const name of ["index.html", "artista.html", "contacto.html", "styles.css", "detail.css", "app.js", "analytics.js", "data", "assets"]) {
  cpSync(resolve(root, name), resolve(dist, name), { recursive: true });
}
const artworks = JSON.parse(readFileSync(resolve(root, "data/artworks.json"), "utf8"));
const layoutClasses = {
  paisaje: "work--featured",
  calas: "work--calas",
  "pajaro-sobre-animal": "work--bronze",
  "figuras-junto-al-estanque": "work--figuras",
  "agujero-negro": "work--black-hole",
  "paisaje-con-figura": "work--mountain",
  "fuegos-lejanos": "work--fires",
  "figura-en-paisaje-2010": "work--figure-2010",
  "paseo-por-ulia": "work--ulia",
  "figura-paisaje-extenso": "work--friedrich",
  "pajaros-negros": "work--black-birds",
  "pajaros-y-eclipse": "work--birds-eclipse"
};
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const localized = (value) => typeof value === "string" ? value : value.es;
const cards = artworks.map((work, index) => {
  const path = artworkPaths[work.id]?.es;
  if (!path) throw new Error(`Missing artwork page for ${work.id}`);
  const title = work.title.es;
  const facts = [work.medium.es, work.year, localized(work.dimensions)].filter(Boolean).join(" · ");
  const sequence = `${String(index + 1).padStart(2, "0")} / ${String(artworks.length).padStart(2, "0")}`;
  return `          <article class="work ${layoutClasses[work.id] || "work--standard"}" data-category="${escapeHtml(work.category)}">
            <a class="work__open" data-work="${escapeHtml(work.id)}" href="${escapeHtml(path)}" aria-label="Ver ${escapeHtml(title)}" data-umami-event="Artwork opened" data-umami-event-artwork="${escapeHtml(work.id)}">
              <span class="work__surface">
                <img${work.id === "agujero-negro" ? ' class="artwork-image--black-hole"' : ""} src="${escapeHtml(work.image)}" alt="${escapeHtml(work.alt.es)}" data-work-alt="${escapeHtml(work.id)}" loading="${index === 0 ? "eager" : "lazy"}" decoding="async" />
              </span>
              <span class="work__caption">
                <span class="work__number">${sequence}</span>
                <span class="work__name" data-work-title="${escapeHtml(work.id)}">${escapeHtml(title)}</span>
                <span class="work__facts">${escapeHtml(facts)}</span>
                <span class="work__action"><span data-i18n="openWork">Ampliar</span><span aria-hidden="true">↗</span></span>
              </span>
            </a>
          </article>`;
}).join("\n\n");
const template = readFileSync(resolve(root, "obra.html"), "utf8");
if (!template.includes("<!-- ARTWORK_CARDS -->")) throw new Error("Missing artwork card marker in archive page");
writeFileSync(resolve(dist, "obra.html"), template.replace("<!-- ARTWORK_CARDS -->", cards));
writeFileSync(resolve(dist, "artworks-data.js"), `window.SASIETA_ARTWORKS = ${JSON.stringify(artworks)};\nwindow.SASIETA_ARTWORK_PATHS = ${JSON.stringify(artworkPaths)};\n`);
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
    <image:image><image:loc>${origin}/assets/artworks/paisaje-con-figura.jpg</image:loc></image:image>
  </url>
  <url>
    <loc>${origin}/obra.html</loc>
${images}
  </url>
  <url><loc>${origin}/artista.html</loc></url>
  <url><loc>${origin}/contacto.html</loc></url>
${artworkEntries}
</urlset>
`);
writeFileSync(resolve(dist, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
writeFileSync(resolve(dist, ".nojekyll"), "");
console.log(`Built homepage and ${pages} artwork pages in ${dist}`);
