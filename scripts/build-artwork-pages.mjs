import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const project = resolve(import.meta.dirname, "..");
const dist = resolve(project, "dist");
const origin = "https://jmsasieta.github.io";
const works = JSON.parse(readFileSync(resolve(project, "data/artworks.json"), "utf8"));
const site = JSON.parse(readFileSync(resolve(project, "data/site.json"), "utf8"));

export const artworkPaths = {
  paisaje: {
    es: "es/obra/paisaje.html",
    eu: "eu/obra/paisaia.html",
    en: "en/work/landscape.html"
  },
  calas: {
    es: "es/obra/calas.html",
    eu: "eu/obra/kala-loreak.html",
    en: "en/work/calla-lilies.html"
  },
  "pajaro-sobre-animal": {
    es: "es/obra/pajaro-sobre-animal.html",
    eu: "eu/obra/txoria-animaliaren-gainean.html",
    en: "en/work/bird-on-an-animal.html"
  }
};

const labels = {
  es: {
    back: "Volver al archivo",
    navWork: "Obra",
    navArtist: "El artista",
    navContact: "Contacto",
    category: { painting: "Pintura", drawing: "Dibujo", sculpture: "Escultura", other: "Obra" },
    about: "Sobre la obra",
    enquiries: "Consultas sobre esta obra",
    enquire: "Escribir sobre esta obra",
    related: "Más obras",
    previous: "Obra anterior",
    next: "Obra siguiente",
    contactSubject: "Consulta sobre",
    skip: "Saltar al contenido",
    location: "Donostia / San Sebastián, Euskadi"
  },
  eu: {
    back: "Artxibora itzuli",
    navWork: "Lanak",
    navArtist: "Artista",
    navContact: "Kontaktua",
    category: { painting: "Pintura", drawing: "Marrazkia", sculpture: "Eskultura", other: "Lana" },
    about: "Lanari buruz",
    enquiries: "Lan honi buruzko kontsultak",
    enquire: "Lan honi buruz idatzi",
    related: "Lan gehiago",
    previous: "Aurreko lana",
    next: "Hurrengo lana",
    contactSubject: "Lanari buruzko kontsulta:",
    skip: "Edukira nagusira joan",
    location: "Donostia / San Sebastián, Euskal Herria"
  },
  en: {
    back: "Back to the archive",
    navWork: "Work",
    navArtist: "The artist",
    navContact: "Contact",
    category: { painting: "Painting", drawing: "Drawing", sculpture: "Sculpture", other: "Work" },
    about: "About the work",
    enquiries: "Enquiries about this work",
    enquire: "Write about this work",
    related: "More work",
    previous: "Previous work",
    next: "Next work",
    contactSubject: "Enquiry about",
    skip: "Skip to content",
    location: "Donostia / San Sebastián, Basque Country"
  }
};

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const localized = (value, language) => typeof value === "string" ? value : value[language];
const indexLabel = (index) => `${String(index + 1).padStart(2, "0")} / ${String(works.length).padStart(2, "0")}`;

function detailPage(work, index, language) {
  const label = labels[language];
  const title = localized(work.title, language);
  const medium = localized(work.medium, language);
  const dimensions = localized(work.dimensions, language);
  const description = localized(work.description, language);
  const alt = localized(work.alt, language);
  const image = `../../${work.image}`;
  const home = `../../index.html?lang=${language}`;
  const canonical = `${origin}/${artworkPaths[work.id][language]}`;
  const absoluteImage = `${origin}/${work.image}`;
  const subject = encodeURIComponent(`${label.contactSubject} ${title}`);
  const alternatives = Object.keys(labels).map((other) =>
    `    <link rel="alternate" hreflang="${other}" href="${origin}/${artworkPaths[work.id][other]}" />`
  ).join("\n");
  const languageLinks = Object.keys(labels).map((other) =>
    `        <a href="../../${artworkPaths[work.id][other]}" lang="${other}" hreflang="${other}"${other === language ? ' aria-current="page"' : ""}>${other.toUpperCase()}</a>`
  ).join('<span aria-hidden="true">/</span>');
  const previous = works[index - 1];
  const next = works[index + 1];
  const previousLink = previous
    ? `<a href="../../${artworkPaths[previous.id][language]}"><span>${escapeHtml(label.previous)}</span><strong>← ${escapeHtml(localized(previous.title, language))}</strong></a>`
    : `<span></span>`;
  const nextLink = next
    ? `<a href="../../${artworkPaths[next.id][language]}"><span>${escapeHtml(label.next)}</span><strong>${escapeHtml(localized(next.title, language))} →</strong></a>`
    : `<span></span>`;

  return `<!doctype html>
<html lang="${language}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#f6f3ed" />
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${canonical}" />
${alternatives}
    <meta property="og:type" content="article" />
    <meta property="og:title" content="${escapeHtml(title)} — José María Sasieta" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${absoluteImage}" />
    <meta property="og:image:alt" content="${escapeHtml(alt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" href="../../assets/favicon.svg" type="image/svg+xml" />
    <link rel="stylesheet" href="../../styles.css" />
    <link rel="stylesheet" href="../../detail.css" />
    <script src="../../analytics.js" defer></script>
    <title>${escapeHtml(title)} — José María Sasieta</title>
  </head>
  <body>
    <a class="skip-link" href="#contenido">${escapeHtml(label.skip)}</a>
    <header class="site-header shell">
      <a class="signature-link" href="${home}#inicio" aria-label="José María Sasieta">
        <img src="../../assets/signature-cutout.png" alt="" aria-hidden="true" />
      </a>
      <nav class="site-nav" aria-label="${escapeHtml(label.navWork)}">
        <a href="${home}#obra">${escapeHtml(label.navWork)}</a>
        <a href="${home}#artista">${escapeHtml(label.navArtist)}</a>
        <a href="${home}#contacto">${escapeHtml(label.navContact)}</a>
      </nav>
      <div class="language-switch" aria-label="Language">
${languageLinks}
      </div>
    </header>

    <main id="contenido" class="detail shell">
      <div class="detail__top">
        <a href="${home}#obra" class="detail__back"><span aria-hidden="true">←</span> ${escapeHtml(label.back)}</a>
        <span>${indexLabel(index)}</span>
      </div>
      <div class="detail__heading">
        <div>
          <p class="overline">${escapeHtml(label.category[work.category])} / José María Sasieta</p>
          <h1>${escapeHtml(title)}</h1>
        </div>
        <p>${escapeHtml(medium)} <span aria-hidden="true">·</span> ${escapeHtml(dimensions)}</p>
      </div>

      <figure class="detail__figure">
        <div class="detail__stage"><img src="${escapeHtml(image)}" alt="${escapeHtml(alt)}" decoding="async" /></div>
        <figcaption>${escapeHtml(title)} <span aria-hidden="true">·</span> ${escapeHtml(medium)}</figcaption>
      </figure>

      <div class="detail__lower">
        <section aria-labelledby="about-title">
          <p class="overline" id="about-title">${escapeHtml(label.about)}</p>
          <p class="detail__description">${escapeHtml(description)}</p>
        </section>
        <aside>
          <p class="overline">${escapeHtml(label.enquiries)}</p>
          <a class="detail__email" href="mailto:${escapeHtml(site.contactEmail)}?subject=${subject}" data-umami-event="Artwork inquiry" data-umami-event-artwork="${escapeHtml(work.id)}">${escapeHtml(label.enquire)} <span aria-hidden="true">↗</span></a>
          <p>${escapeHtml(label.location)}</p>
        </aside>
      </div>

      <nav class="detail__adjacent" aria-label="${escapeHtml(label.related)}">
        ${previousLink}
        ${nextLink}
      </nav>
    </main>
    <footer class="site-footer shell">
      <span>José María Sasieta</span>
      <span>${escapeHtml(label.location)}</span>
      <span>© 2026</span>
    </footer>
  </body>
</html>
`;
}

export function buildArtworkPages() {
  for (const [index, work] of works.entries()) {
    if (!artworkPaths[work.id]) throw new Error(`Missing localized paths for ${work.id}`);
    for (const language of Object.keys(labels)) {
      const path = resolve(dist, artworkPaths[work.id][language]);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, detailPage(work, index, language));
    }
  }
  return works.length * Object.keys(labels).length;
}
