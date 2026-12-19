const translations = {
  es: {
    skip: "Saltar al contenido",
    brandHome: "José María Sasieta — inicio",
    navLabel: "Navegación principal",
    navWork: "Obra",
    navAbout: "El artista",
    navContact: "Contacto",
    languageLabel: "Idioma",
    heroEyebrow: "Artista · Donostia",
    heroLead: "Pintura, dibujo y escultura. Un archivo de obra que empieza en Donostia.",
    heroCta: "Explorar la obra",
    heroVisualCaption: "Archivo de obra",
    worksEyebrow: "Obra / Archivo",
    worksTitle: "Obra",
    worksIntro: "Explora cada pieza y consulta sus detalles directamente con el artista.",
    categoriesLabel: "Disciplinas",
    categoryPainting: "Pintura",
    categoryDrawing: "Dibujo",
    categorySculpture: "Escultura",
    categoryOther: "Otras obras",
    emptyNote: "El archivo está en preparación. Las fotografías de las obras aparecerán aquí.",
    filterLabel: "Filtrar obras",
    filterAll: "Todas",
    aboutEyebrow: "El artista",
    aboutTitle: "José María Sasieta",
    artistSketchAlt: "Boceto abstracto de un pájaro posado sobre una varilla",
    exhibitionsTitle: "Exposiciones seleccionadas",
    location: "Donostia / San Sebastián, Euskadi",
    contactEyebrow: "Contacto",
    contactTitle: "Hablemos de arte",
    contactIntro: "Para consultas sobre disponibilidad, exposiciones o colaboraciones:",
    inquireWork: "Preguntar por esta obra",
    inquirySubject: (title) => `Consulta sobre «${title}»`,
    footerRole: "Pintura · Dibujo · Escultura",
    close: "Cerrar",
    previous: "Anterior",
    next: "Siguiente",
    viewWork: "Ver obra: ",
    count: (n) => `${n} ${n === 1 ? "obra" : "obras"}`,
    pageTitle: "José María Sasieta — Artista",
    pageDescription: "José María Sasieta, artista en Donostia. Pintura, dibujo y escultura."
  },
  eu: {
    skip: "Edukira nagusira joan",
    brandHome: "José María Sasieta — hasiera",
    navLabel: "Nabigazio nagusia",
    navWork: "Lanak",
    navAbout: "Artista",
    navContact: "Harremana",
    languageLabel: "Hizkuntza",
    heroEyebrow: "Artista · Donostia",
    heroLead: "Pintura, marrazkia eta eskultura. Donostiatik sortutako lanen artxiboa.",
    heroCta: "Lanak ikusi",
    heroVisualCaption: "Lanen artxiboa",
    worksEyebrow: "Lanak / Artxiboa",
    worksTitle: "Lanak",
    worksIntro: "Ezagutu lan bakoitza eta galdetu xehetasunei buruz artistari.",
    categoriesLabel: "Diziplinak",
    categoryPainting: "Pintura",
    categoryDrawing: "Marrazkia",
    categorySculpture: "Eskultura",
    categoryOther: "Beste lan batzuk",
    emptyNote: "Artxiboa prestatzen ari gara. Lanen argazkiak hemen agertuko dira.",
    filterLabel: "Lanak iragazi",
    filterAll: "Guztiak",
    aboutEyebrow: "Artista",
    aboutTitle: "José María Sasieta",
    artistSketchAlt: "Hagatxo baten gainean pausatutako txori baten zirriborro abstraktua",
    exhibitionsTitle: "Erakusketa hautatuak",
    location: "Donostia, Euskal Herria",
    contactEyebrow: "Harremana",
    contactTitle: "Hitz egin dezagun arteaz",
    contactIntro: "Lanen eskuragarritasunari, erakusketei edo lankidetzei buruz galdetzeko:",
    inquireWork: "Lan honi buruz galdetu",
    inquirySubject: (title) => `${title} lanari buruzko kontsulta`,
    footerRole: "Pintura · Marrazkia · Eskultura",
    close: "Itxi",
    previous: "Aurrekoa",
    next: "Hurrengoa",
    viewWork: "Ikusi lana: ",
    count: (n) => `${n} lan`,
    pageTitle: "José María Sasieta — Artista",
    pageDescription: "José María Sasieta, Donostiako artista. Pintura, marrazkia eta eskultura."
  },
  en: {
    skip: "Skip to content",
    brandHome: "José María Sasieta — home",
    navLabel: "Main navigation",
    navWork: "Work",
    navAbout: "The artist",
    navContact: "Contact",
    languageLabel: "Language",
    heroEyebrow: "Artist · Donostia",
    heroLead: "Painting, drawing, and sculpture. An evolving archive of work from Donostia.",
    heroCta: "Explore the work",
    heroVisualCaption: "Archive of work",
    worksEyebrow: "Work / Archive",
    worksTitle: "Work",
    worksIntro: "Explore each piece and ask the artist about it directly.",
    categoriesLabel: "Disciplines",
    categoryPainting: "Painting",
    categoryDrawing: "Drawing",
    categorySculpture: "Sculpture",
    categoryOther: "Other work",
    emptyNote: "The archive is being prepared. Photographs of the artworks will appear here.",
    filterLabel: "Filter artworks",
    filterAll: "All",
    aboutEyebrow: "The artist",
    aboutTitle: "José María Sasieta",
    artistSketchAlt: "Abstract sketch of a bird perched on a slender rod",
    exhibitionsTitle: "Selected exhibitions",
    location: "Donostia / San Sebastián, Basque Country",
    contactEyebrow: "Contact",
    contactTitle: "Let's talk about art",
    contactIntro: "For enquiries about availability, exhibitions, or collaborations:",
    inquireWork: "Enquire about this work",
    inquirySubject: (title) => `Inquiry about “${title}”`,
    footerRole: "Painting · Drawing · Sculpture",
    close: "Close",
    previous: "Previous",
    next: "Next",
    viewWork: "View artwork: ",
    count: (n) => `${n} ${n === 1 ? "work" : "works"}`,
    pageTitle: "José María Sasieta — Artist",
    pageDescription: "José María Sasieta, artist in Donostia. Painting, drawing, and sculpture."
  }
};

const categoryOrder = ["painting", "drawing", "sculpture", "other"];
const categoryKeys = {
  painting: "categoryPainting",
  drawing: "categoryDrawing",
  sculpture: "categorySculpture",
  other: "categoryOther"
};

const elements = {
  empty: document.getElementById("works-empty"),
  loaded: document.getElementById("works-loaded"),
  filters: document.getElementById("gallery-filters"),
  count: document.getElementById("gallery-count"),
  gallery: document.getElementById("gallery"),
  bio: document.getElementById("artist-bio"),
  email: document.getElementById("contact-email"),
  heroImage: document.getElementById("hero-image"),
  heroPlaceholder: document.getElementById("hero-placeholder"),
  dialog: document.getElementById("artwork-dialog"),
  dialogImage: document.getElementById("dialog-image"),
  dialogCategory: document.getElementById("dialog-category"),
  dialogTitle: document.getElementById("dialog-title"),
  dialogMeta: document.getElementById("dialog-meta"),
  dialogDescription: document.getElementById("dialog-description"),
  dialogInquire: document.getElementById("dialog-inquire"),
  dialogPosition: document.getElementById("dialog-position"),
  dialogPrevious: document.getElementById("dialog-prev"),
  dialogNext: document.getElementById("dialog-next"),
  dialogClose: document.getElementById("dialog-close")
};

let site = {};
let artworks = [];
let visibleArtworks = [];
let activeCategory = "all";
let selectedIndex = 0;
let lastFocusedElement = null;

function initialLanguage() {
  try {
    const saved = localStorage.getItem("jms-language");
    if (saved && translations[saved]) return saved;
  } catch { /* Local storage may be unavailable. */ }
  const browserLanguage = (navigator.language || "").toLowerCase();
  if (browserLanguage.startsWith("eu")) return "eu";
  if (browserLanguage.startsWith("en")) return "en";
  return "es";
}

let language = initialLanguage();

function localized(value) {
  if (typeof value === "string" || typeof value === "number") return String(value);
  if (!value || typeof value !== "object") return "";
  return value[language] || value.es || value.eu || value.en || "";
}

function artworkImagePath(path) {
  if (typeof path !== "string") return null;
  try {
    const url = new URL(path, location.href);
    if (url.origin !== location.origin || !url.pathname.startsWith("/assets/artworks/")) return null;
    return url.pathname;
  } catch {
    return null;
  }
}

function heroImagePath(path) {
  if (typeof path !== "string") return null;
  try {
    const url = new URL(path, location.href);
    if (url.origin !== location.origin || !url.pathname.startsWith("/assets/")) return null;
    return url.pathname;
  } catch {
    return null;
  }
}

function setLanguage(nextLanguage) {
  if (!translations[nextLanguage]) return;
  language = nextLanguage;
  const copy = translations[language];
  document.documentElement.lang = language;
  document.title = copy.pageTitle;
  document.querySelector('meta[name="description"]').content = copy.pageDescription;
  document.querySelector('meta[property="og:title"]').content = copy.pageTitle;
  document.querySelector('meta[property="og:description"]').content = copy.pageDescription;

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const value = copy[node.dataset.i18n];
    if (typeof value === "string") node.textContent = value;
  });
  document.querySelectorAll("[data-aria-i18n]").forEach((node) => {
    const value = copy[node.dataset.ariaI18n];
    if (typeof value === "string") node.setAttribute("aria-label", value);
  });
  document.querySelectorAll("[data-alt-i18n]").forEach((node) => {
    const value = copy[node.dataset.altI18n];
    if (typeof value === "string") node.setAttribute("alt", value);
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
  elements.bio.textContent = localized(site.bio) || elements.bio.textContent;
  elements.heroImage.alt = localized(site.heroImageAlt) || "";
  renderGallery();
  if (elements.dialog.open) renderDialog();
  try { localStorage.setItem("jms-language", language); } catch { /* Ignore blocked storage. */ }
}

function renderSiteDetails() {
  const email = typeof site.contactEmail === "string" ? site.contactEmail.trim() : "";
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    elements.email.href = `mailto:${email}`;
    elements.email.textContent = email;
    elements.email.hidden = false;
  } else {
    elements.email.hidden = true;
  }

  const image = heroImagePath(site.heroImage);
  if (image) {
    elements.heroImage.src = image;
    elements.heroImage.hidden = false;
    elements.heroPlaceholder.hidden = true;
    elements.heroImage.onerror = () => {
      elements.heroImage.hidden = true;
      elements.heroPlaceholder.hidden = false;
    };
  }
}

function initAnalytics() {
  const id = typeof site.analyticsWebsiteId === "string" ? site.analyticsWebsiteId.trim() : "";
  if (!/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(id)) return;
  if (["localhost", "127.0.0.1", "::1"].includes(location.hostname)) return;
  const script = document.createElement("script");
  script.src = "https://cloud.umami.is/script.js";
  script.async = true;
  script.dataset.websiteId = id;
  script.dataset.excludeHash = "true";
  document.head.append(script);
}

function categoryName(category) {
  return translations[language][categoryKeys[category] || categoryKeys.other];
}

function renderFilters() {
  elements.filters.replaceChildren();
  const present = categoryOrder.filter((category) => artworks.some((work) => work.category === category));
  ["all", ...present].forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = category === "all" ? translations[language].filterAll : categoryName(category);
    button.setAttribute("aria-pressed", String(category === activeCategory));
    button.dataset.umamiEvent = "Artwork filter";
    button.dataset.umamiEventCategory = category;
    button.addEventListener("click", () => {
      activeCategory = category;
      renderGallery();
    });
    elements.filters.append(button);
  });
}

function createArtworkCard(work, index) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "artwork-card";
  card.setAttribute("aria-label", translations[language].viewWork + localized(work.title));
  card.dataset.umamiEvent = "Artwork opened";
  card.dataset.umamiEventArtwork = work.id;
  card.addEventListener("click", () => openDialog(index));

  const imageWrap = document.createElement("span");
  imageWrap.className = "artwork-card__image";
  const image = document.createElement("img");
  image.src = artworkImagePath(work.image);
  image.alt = localized(work.alt) || localized(work.title);
  image.loading = "lazy";
  image.decoding = "async";
  imageWrap.append(image);

  const row = document.createElement("span");
  row.className = "artwork-card__row";
  const title = document.createElement("span");
  title.className = "artwork-card__title";
  title.textContent = localized(work.title);
  const year = document.createElement("span");
  year.className = "artwork-card__year";
  year.textContent = work.year || "";
  row.append(title, year);

  const category = document.createElement("span");
  category.className = "artwork-card__category";
  category.textContent = categoryName(work.category);
  card.append(imageWrap, row, category);
  return card;
}

function renderGallery() {
  if (!artworks.length) {
    elements.empty.hidden = false;
    elements.loaded.hidden = true;
    return;
  }
  elements.empty.hidden = true;
  elements.loaded.hidden = false;
  renderFilters();
  visibleArtworks = activeCategory === "all"
    ? artworks
    : artworks.filter((work) => work.category === activeCategory);
  elements.count.textContent = translations[language].count(visibleArtworks.length);
  elements.gallery.replaceChildren(...visibleArtworks.map(createArtworkCard));
}

function renderDialog() {
  const work = visibleArtworks[selectedIndex];
  if (!work) return;
  elements.dialogImage.src = artworkImagePath(work.image);
  elements.dialogImage.alt = localized(work.alt) || localized(work.title);
  elements.dialogCategory.textContent = categoryName(work.category);
  elements.dialogTitle.textContent = localized(work.title);
  elements.dialogMeta.textContent = [work.year, localized(work.medium), localized(work.dimensions)]
    .filter(Boolean).join(" · ");
  elements.dialogMeta.hidden = !elements.dialogMeta.textContent;
  elements.dialogDescription.textContent = localized(work.description);
  elements.dialogDescription.hidden = !elements.dialogDescription.textContent;
  const email = typeof site.contactEmail === "string" ? site.contactEmail.trim() : "";
  elements.dialogInquire.hidden = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!elements.dialogInquire.hidden) {
    const subject = translations[language].inquirySubject(localized(work.title));
    elements.dialogInquire.href = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
    elements.dialogInquire.dataset.umamiEventArtwork = work.id;
  }
  elements.dialogPosition.textContent = `${selectedIndex + 1} / ${visibleArtworks.length}`;
  elements.dialogPrevious.disabled = selectedIndex === 0;
  elements.dialogNext.disabled = selectedIndex === visibleArtworks.length - 1;
}

function openDialog(index) {
  selectedIndex = index;
  lastFocusedElement = document.activeElement;
  renderDialog();
  elements.dialog.showModal();
  document.body.classList.add("dialog-open");
  elements.dialogClose.focus();
}

async function loadContent() {
  const [siteResult, worksResult] = await Promise.allSettled([
    fetch("data/site.json").then((response) => {
      if (!response.ok) throw new Error("Could not load site details");
      return response.json();
    }),
    fetch("data/artworks.json").then((response) => {
      if (!response.ok) throw new Error("Could not load artworks");
      return response.json();
    })
  ]);

  if (siteResult.status === "fulfilled") site = siteResult.value;
  if (worksResult.status === "fulfilled" && Array.isArray(worksResult.value)) {
    artworks = worksResult.value
      .filter((work) => work && typeof work === "object" && localized(work.title) && artworkImagePath(work.image))
      .map((work) => ({ ...work, category: categoryOrder.includes(work.category) ? work.category : "other" }))
      .sort((a, b) => (a.order ?? 9999) - (b.order ?? 9999));
  }
  renderSiteDetails();
  setLanguage(language);
  initAnalytics();
}

document.getElementById("year").textContent = new Date().getFullYear();
document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});
elements.dialogClose.addEventListener("click", () => elements.dialog.close());
elements.dialogPrevious.addEventListener("click", () => {
  if (selectedIndex > 0) { selectedIndex--; renderDialog(); }
});
elements.dialogNext.addEventListener("click", () => {
  if (selectedIndex < visibleArtworks.length - 1) { selectedIndex++; renderDialog(); }
});
elements.dialog.addEventListener("click", (event) => {
  if (event.target === elements.dialog) elements.dialog.close();
});
elements.dialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  if (lastFocusedElement?.isConnected) lastFocusedElement.focus();
});
elements.dialog.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" && selectedIndex > 0) {
    selectedIndex--;
    renderDialog();
  }
  if (event.key === "ArrowRight" && selectedIndex < visibleArtworks.length - 1) {
    selectedIndex++;
    renderDialog();
  }
});

setLanguage(language);
loadContent();
