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
  },
  "figuras-junto-al-estanque": {
    es: "es/obra/figuras-junto-al-estanque.html",
    eu: "eu/obra/irudiak-urmaelaren-ondoan.html",
    en: "en/work/figures-by-the-pond.html"
  },
  "agujero-negro": {
    es: "es/obra/agujero-negro.html",
    eu: "eu/obra/zulo-beltza.html",
    en: "en/work/black-hole.html"
  },
  "paisaje-con-figura": {
    es: "es/obra/paisaje-de-montana-con-figura-solitaria.html",
    eu: "eu/obra/mendiko-paisaia-irudi-bakartiarekin.html",
    en: "en/work/mountain-landscape-with-lonely-figure.html"
  },
  "fuegos-lejanos": {
    es: "es/obra/fuegos-de-tiempos-lejanos.html",
    eu: "eu/obra/aspaldiko-suak.html",
    en: "en/work/past-distance-fires.html"
  },
  "figura-en-paisaje-2010": {
    es: "es/obra/figura-en-un-paisaje-homenaje-a-friedrich.html",
    eu: "eu/obra/irudia-paisaia-batean-friedrichi-omenaldia.html",
    en: "en/work/figure-in-a-landscape-homage-to-friedrich.html"
  },
  "paseo-por-ulia": {
    es: "es/obra/paseo-solitario-por-ulia.html",
    eu: "eu/obra/uliako-ibilaldi-bakartia.html",
    en: "en/work/solitary-walk-on-ulia.html"
  },
  "figura-paisaje-extenso": {
    es: "es/obra/figura-en-un-paisaje-extenso.html",
    eu: "eu/obra/irudia-paisaia-zabal-batean.html",
    en: "en/work/figure-in-an-expansive-landscape.html"
  },
  "pajaros-negros": {
    es: "es/obra/pajaros-negros.html",
    eu: "eu/obra/txori-beltzak.html",
    en: "en/work/black-birds.html"
  },
  "pajaros-y-eclipse": {
    es: "es/obra/pajaros-y-eclipse.html",
    eu: "eu/obra/txoriak-eta-eklipsea.html",
    en: "en/work/birds-and-eclipse.html"
  }
};

const labels = {
  es: {
    back: "Volver al archivo",
    navHome: "Inicio",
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
    source: "Publicada por el artista en Instagram",
    sourceBlog: "Publicada por el artista en su blog",
    skip: "Saltar al contenido",
    location: "Donostia / San Sebastián, Euskadi"
  },
  eu: {
    back: "Artxibora itzuli",
    navHome: "Hasiera",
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
    source: "Artistak Instagramen argitaratua",
    sourceBlog: "Artistak bere blogean argitaratua",
    skip: "Edukira nagusira joan",
    location: "Donostia / San Sebastián, Euskal Herria"
  },
  en: {
    back: "Back to the archive",
    navHome: "Home",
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
    source: "Posted by the artist on Instagram",
    sourceBlog: "Posted by the artist on his blog",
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
  const archive = `../../obra.html?lang=${language}`;
  const artist = `../../artista.html?lang=${language}`;
  const contact = `../../contacto.html?lang=${language}`;
  const canonical = `${origin}/${artworkPaths[work.id][language]}`;
  const absoluteImage = `${origin}/${work.image}`;
  const subject = encodeURIComponent(`${label.contactSubject} ${title}`);
  const facts = [medium, work.year, dimensions].filter(Boolean).map(escapeHtml).join(' <span aria-hidden="true">·</span> ');
  const source = work.sourceUrl
    ? `<a class="detail__source" href="${escapeHtml(work.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(work.sourceType === "blog" ? label.sourceBlog : label.source)} <span aria-hidden="true">↗</span></a>`
    : "";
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
    <meta name="theme-color" content="#f8f8f5" />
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
    <link rel="stylesheet" href="../../styles.css?v=20261221-1" />
    <link rel="stylesheet" href="../../detail.css?v=20261221-1" />
    <script src="../../analytics.js" defer></script>
    <title>${escapeHtml(title)} — José María Sasieta</title>
  </head>
  <body>
    <a class="skip-link" href="#contenido">${escapeHtml(label.skip)}</a>
    <header class="site-header shell">
      <a class="signature-link" href="${home}" aria-label="José María Sasieta">
        <img src="../../assets/signature-cutout.png" alt="" aria-hidden="true" />
      </a>
      <nav class="site-nav" aria-label="${escapeHtml(label.navWork)}">
        <a href="${home}">${escapeHtml(label.navHome)}</a>
        <a href="${archive}" aria-current="page">${escapeHtml(label.navWork)}</a>
        <a href="${artist}">${escapeHtml(label.navArtist)}</a>
        <a href="${contact}">${escapeHtml(label.navContact)}</a>
      </nav>
      <div class="language-switch" aria-label="Language">
${languageLinks}
      </div>
    </header>

    <main id="contenido" class="detail shell">
      <div class="detail__top">
        <a href="${archive}" class="detail__back"><span aria-hidden="true">←</span> ${escapeHtml(label.back)}</a>
        <span>${indexLabel(index)}</span>
      </div>
      <div class="detail__heading">
        <div>
          <p class="overline">${escapeHtml(label.category[work.category])} / José María Sasieta</p>
          <h1>${escapeHtml(title)}</h1>
        </div>
        <div class="detail__heading-aside">
          <p>${facts}</p>
          <a class="detail__inquiry" href="mailto:${escapeHtml(site.contactEmail)}?subject=${subject}" data-umami-event="Artwork inquiry" data-umami-event-artwork="${escapeHtml(work.id)}">${escapeHtml(label.enquire)} <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <figure class="detail__figure">
        <div class="detail__stage"><img class="${work.id === "agujero-negro" ? "artwork-image--black-hole" : ""}" src="${escapeHtml(image)}" alt="${escapeHtml(alt)}" decoding="async" /></div>
        <figcaption>${escapeHtml(title)}${work.year ? ` <span aria-hidden="true">·</span> ${escapeHtml(work.year)}` : ""}</figcaption>
      </figure>

      <div class="detail__lower">
        <section aria-labelledby="about-title">
          <p class="overline" id="about-title">${escapeHtml(label.about)}</p>
          <p class="detail__description">${escapeHtml(description)}</p>${source ? `
          ${source}` : ""}
        </section>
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
