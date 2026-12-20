const copy = {
  es: {
    skip: "Saltar al contenido",
    home: "José María Sasieta — inicio",
    navigation: "Navegación principal",
    language: "Idioma",
    navWork: "Obra",
    navArtist: "El artista",
    navContact: "Contacto",
    openingOverline: "Artista / Donostia",
    practice: "Pintura, dibujo y escultura",
    worksOverline: "Archivo de obra",
    worksTitle: "Obra seleccionada",
    worksAside: "Una selección de pintura y escultura.",
    workFilters: "Filtrar obras",
    filterAll: "Todas",
    filterPainting: "Pintura",
    filterDrawing: "Dibujo",
    filterSculpture: "Escultura",
    drawingSoon: "El archivo de dibujo se está preparando.",
    artistOverline: "Trayectoria",
    artistTitle: "El artista",
    bio: "José María Sasieta (Zumarraga, 1955) trabaja desde Donostia. Su práctica reúne pintura, dibujo y escultura. En sus esculturas, las formas figurativas conviven con el hierro, la cerámica y el bronce.",
    birdAlt: "Boceto abstracto de un pájaro posado sobre una varilla",
    sketchCaption: "Apunte de pájaro",
    exhibitions: "Exposiciones seleccionadas",
    contactOverline: "Correspondencia",
    contactTitle: "Contacto",
    contactIntro: "Para consultas sobre obras, exposiciones o colaboraciones:",
    location: "Donostia / San Sebastián, Euskadi",
    footerPractice: "Pintura · Dibujo · Escultura",
    close: "Cerrar",
    viewPage: "Ver la página de la obra",
    previous: "Anterior",
    next: "Siguiente",
    inquire: "Escribir sobre esta obra",
    viewWork: "Ver",
    painting: "Pintura",
    drawing: "Dibujo",
    sculpture: "Escultura",
    emailSubject: "Consulta sobre"
  },
  eu: {
    skip: "Edukira nagusira joan",
    home: "José María Sasieta — hasiera",
    navigation: "Nabigazio nagusia",
    language: "Hizkuntza",
    navWork: "Lanak",
    navArtist: "Artista",
    navContact: "Kontaktua",
    openingOverline: "Artista / Donostia",
    practice: "Pintura, marrazkia eta eskultura",
    worksOverline: "Lanen artxiboa",
    worksTitle: "Hautatutako lanak",
    worksAside: "Pintura eta eskultura hautaketa bat.",
    workFilters: "Lanak iragazi",
    filterAll: "Guztiak",
    filterPainting: "Pintura",
    filterDrawing: "Marrazkia",
    filterSculpture: "Eskultura",
    drawingSoon: "Marrazkien artxiboa prestatzen ari gara.",
    artistOverline: "Ibilbidea",
    artistTitle: "Artista",
    bio: "José María Sasieta (Zumarraga, 1955) Donostian ari da lanean. Pintura, marrazkia eta eskultura lantzen ditu. Bere eskulturetan, forma figuratiboak burdinarekin, zeramikarekin eta brontzearekin uztartzen ditu.",
    birdAlt: "Hagaxka baten gainean dagoen txori baten zirriborro abstraktua",
    sketchCaption: "Txoriaren zirriborroa",
    exhibitions: "Hautatutako erakusketak",
    contactOverline: "Korrespondentzia",
    contactTitle: "Kontaktua",
    contactIntro: "Lanei, erakusketei edo lankidetzei buruz galdetzeko:",
    location: "Donostia / San Sebastián, Euskal Herria",
    footerPractice: "Pintura · Marrazkia · Eskultura",
    close: "Itxi",
    viewPage: "Lanaren orria ikusi",
    previous: "Aurrekoa",
    next: "Hurrengoa",
    inquire: "Lan honi buruz idatzi",
    viewWork: "Ikusi",
    painting: "Pintura",
    drawing: "Marrazkia",
    sculpture: "Eskultura",
    emailSubject: "Lanari buruzko kontsulta:"
  },
  en: {
    skip: "Skip to content",
    home: "José María Sasieta — home",
    navigation: "Main navigation",
    language: "Language",
    navWork: "Work",
    navArtist: "The artist",
    navContact: "Contact",
    openingOverline: "Artist / Donostia",
    practice: "Painting, drawing, and sculpture",
    worksOverline: "Archive of work",
    worksTitle: "Selected work",
    worksAside: "A selection of painting and sculpture.",
    workFilters: "Filter works",
    filterAll: "All",
    filterPainting: "Painting",
    filterDrawing: "Drawing",
    filterSculpture: "Sculpture",
    drawingSoon: "The drawing archive is being prepared.",
    artistOverline: "Biography",
    artistTitle: "The artist",
    bio: "José María Sasieta (born in Zumarraga in 1955) works from Donostia. His practice spans painting, drawing, and sculpture. In his sculptures, figurative forms meet iron, ceramic, and bronze.",
    birdAlt: "Abstract sketch of a bird perched on a slender rod",
    sketchCaption: "Study of a bird",
    exhibitions: "Selected exhibitions",
    contactOverline: "Correspondence",
    contactTitle: "Contact",
    contactIntro: "For enquiries about works, exhibitions, or collaborations:",
    location: "Donostia / San Sebastián, Basque Country",
    footerPractice: "Painting · Drawing · Sculpture",
    close: "Close",
    viewPage: "View the artwork page",
    previous: "Previous",
    next: "Next",
    inquire: "Write about this work",
    viewWork: "View",
    painting: "Painting",
    drawing: "Drawing",
    sculpture: "Sculpture",
    emailSubject: "Enquiry about"
  }
};

const works = [
  {
    id: "paisaje",
    image: "assets/artworks/paisaje.jpg",
    category: "painting",
    dimensions: "30 × 40 cm",
    title: { es: "Paisaje", eu: "Paisaia", en: "Landscape" },
    medium: { es: "Óleo sobre lienzo", eu: "Olio-pintura mihise gainean", en: "Oil on canvas" },
    alt: {
      es: "Paisaje, óleo con cielo azul y colinas verdes",
      eu: "Paisaia, zeru urdina eta muino berdeak dituen olio-pintura",
      en: "Landscape, an oil painting with a blue sky and green hills"
    },
    description: {
      es: "Óleo de pincelada enérgica y color intenso. Los azules del cielo y del agua se encuentran con verdes y tonos tierra; el paisaje sugiere movimiento y una calma contemplativa.",
      eu: "Pintzelkada biziak eta kolore indartsuak dituen olio-pintura. Zeruko eta uretako urdinak berdeekin eta lur koloreekin elkartzen dira; paisaiak mugimendua eta lasaitasun kontenplatiboa iradokitzen ditu.",
      en: "An oil painting with energetic brushwork and vivid colour. Blues in the sky and water meet greens and earthy tones, suggesting movement and a contemplative calm."
    }
  },
  {
    id: "calas",
    image: "assets/artworks/calas.jpg",
    category: "sculpture",
    dimensions: { es: "60 cm de alto", eu: "60 cm-ko altuera", en: "60 cm high" },
    title: { es: "Calas", eu: "Kala-loreak", en: "Calla Lilies" },
    medium: { es: "Hierro y cerámica", eu: "Burdina eta zeramika", en: "Iron and ceramic" },
    alt: {
      es: "Fotografía de la escultura Calas, de hierro y cerámica",
      eu: "Kala-loreak eskulturaren argazkia, burdinaz eta zeramikaz egina",
      en: "Photograph of Calla Lilies, a sculpture in iron and ceramic"
    },
    description: {
      es: "Dos formas cerámicas claras coronan largos tallos de hierro sobre una base compacta. La verticalidad y el contraste de materiales evocan flores que se alzan con ligereza.",
      eu: "Zeramikazko bi forma argi burdinazko zurtoin luzeen gainean daude, oinarri trinko batean. Bertikaltasunak eta materialen kontrasteak arin altxatzen diren loreak ekartzen dituzte gogora.",
      en: "Two pale ceramic forms crown long iron stems on a compact base. Their height and the contrast of materials evoke flowers rising with a sense of lightness."
    }
  },
  {
    id: "pajaro-sobre-animal",
    image: "assets/artworks/pajaro-sobre-animal.jpg",
    category: "sculpture",
    dimensions: { es: "35 cm de alto", eu: "35 cm-ko altuera", en: "35 cm high" },
    title: {
      es: "Pájaro sobre animal",
      eu: "Txoria animaliaren gainean",
      en: "Bird on an Animal"
    },
    medium: { es: "Bronce", eu: "Brontzea", en: "Bronze" },
    alt: {
      es: "Fotografía de la escultura de bronce Pájaro sobre animal",
      eu: "Txoria animaliaren gainean brontzezko eskulturaren argazkia",
      en: "Photograph of the bronze sculpture Bird on an Animal"
    },
    description: {
      es: "Escultura de bronce de silueta alargada, con un pájaro sobre una forma animal estilizada. Sus líneas finas y proporciones inesperadas crean un equilibrio lúdico y casi onírico.",
      eu: "Silueta luzeko brontzezko eskultura da, animalia forma estilizatu baten gainean dagoen txori batekin. Lerro finek eta proportzio harrigarriek oreka jostalari eta ia ametsezkoa sortzen dute.",
      en: "A bronze sculpture with an elongated silhouette, a bird poised above a stylised animal form. Fine lines and unexpected proportions give it a playful, almost dreamlike balance."
    }
  }
];

const workPaths = {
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

let language = "es";

function valueFor(value) {
  return typeof value === "string" ? value : value[language];
}

function applyLanguage(nextLanguage) {
  if (!copy[nextLanguage]) return;
  language = nextLanguage;
  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = copy[language][element.dataset.i18n];
  });
  document.querySelectorAll("[data-aria-i18n]").forEach((element) => {
    element.setAttribute("aria-label", copy[language][element.dataset.ariaI18n]);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.alt = copy[language][element.dataset.i18nAlt];
  });

  works.forEach((work) => {
    document.querySelector(`[data-work-title="${work.id}"]`).textContent = work.title[language];
    document.querySelector(`[data-work-medium="${work.id}"]`).textContent = work.medium[language];
    document.querySelector(`[data-work-dimensions="${work.id}"]`).textContent = valueFor(work.dimensions);
    document.querySelector(`[data-work-alt="${work.id}"]`).alt = work.alt[language];
    const link = document.querySelector(`[data-work="${work.id}"]`);
    link.setAttribute("aria-label", `${copy[language].viewWork} ${work.title[language]}`);
    link.href = workPaths[work.id][language];
  });

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });

  try {
    const url = new URL(location.href);
    url.searchParams.set("lang", language);
    history.replaceState(null, "", url);
  } catch { /* Local file URLs may not support history updates. */ }
  try { localStorage.setItem("sasieta-language", language); } catch { /* Storage may be unavailable. */ }
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.language));
});

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;
    const galleryWorks = document.querySelectorAll(".gallery .work");
    galleryWorks.forEach((work) => {
      work.hidden = category !== "all" && work.dataset.category !== category;
    });
    document.querySelector(".gallery-empty").hidden = [...galleryWorks].some((work) => !work.hidden);
    document.querySelectorAll("[data-filter]").forEach((filter) => {
      filter.setAttribute("aria-pressed", String(filter === button));
    });
  });
});

const artworkDialog = document.querySelector(".artwork-dialog");
let lastArtworkLink;

document.querySelectorAll(".work__open").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || typeof artworkDialog.showModal !== "function") return;
    const work = works.find((item) => item.id === link.dataset.work);
    if (!work) return;
    event.preventDefault();
    lastArtworkLink = link;
    artworkDialog.querySelector(".artwork-dialog__stage img").src = work.image;
    artworkDialog.querySelector(".artwork-dialog__stage img").alt = work.alt[language];
    artworkDialog.querySelector("#artwork-dialog-title").textContent = work.title[language];
    artworkDialog.querySelector("[data-dialog-category]").textContent = `${copy[language][work.category]} / José María Sasieta`;
    artworkDialog.querySelector("[data-dialog-medium]").textContent = work.medium[language];
    artworkDialog.querySelector("[data-dialog-dimensions]").textContent = valueFor(work.dimensions);
    artworkDialog.querySelector("[data-dialog-description]").textContent = work.description[language];
    artworkDialog.querySelector(".artwork-dialog__inquiry").href = `${document.querySelector(".contact__email").getAttribute("href")}?subject=${encodeURIComponent(`${copy[language].emailSubject} ${work.title[language]}`)}`;
    artworkDialog.querySelector(".artwork-dialog__inquiry").dataset.umamiEventArtwork = work.id;
    artworkDialog.querySelector(".artwork-dialog__page").href = workPaths[work.id][language];
    artworkDialog.showModal();
  });
});

artworkDialog.querySelector(".artwork-dialog__close").addEventListener("click", () => artworkDialog.close());
artworkDialog.addEventListener("click", (event) => {
  if (event.target === artworkDialog) artworkDialog.close();
});
artworkDialog.addEventListener("close", () => lastArtworkLink?.focus());

const requestedLanguage = new URLSearchParams(location.search).get("lang");
if (copy[requestedLanguage]) {
  applyLanguage(requestedLanguage);
} else {
  try {
    const savedLanguage = localStorage.getItem("sasieta-language");
    if (copy[savedLanguage]) applyLanguage(savedLanguage);
  } catch { /* Storage may be unavailable. */ }
}
