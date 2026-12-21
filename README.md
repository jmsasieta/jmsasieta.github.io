# José María Sasieta — portfolio

A static portfolio for José María Sasieta, with Spanish, Basque, and English copy. The live address is `https://jmsasieta.github.io/`. The public repository's `main` branch contains the built site; its `source` branch contains the editable project. The site has separate Home, Work, Artist, and Contact pages. Home introduces the artist and links to the complete archive with an artwork image. Each work has a separate, shareable page in each language. The owner or their assistant updates artwork in `source`, builds the site, then publishes the resulting `dist/` files to `main`.

## Current works

- *Paisaje* — oil on canvas, 30 × 40 cm
- *Calas* — iron and ceramic, 60 cm high
- *Pájaro sobre animal* — bronze, 35 cm high
- Nine drawings selected from the artist's [drawings Instagram](https://www.instagram.com/sasieta.drawings/) and [art blog](https://sasieta.blogspot.com/). They trace a recurring line through open landscapes, isolated figures, birds, and dark geometric forms. Each drawing record links to its original post.

The first three artwork records come from the artist's emails. Their years have not been supplied, so they are not shown. For the later drawings, years, dimensions, and materials appear only when stated in the original Instagram caption. Blog publication dates are not treated as artwork creation dates. Titles and descriptions are translated for Spanish, Basque, and English.

## Biography sources

Martin confirmed that the public records below refer to his father:

- [Sortzaileak artist catalogue](https://sortzaileak.eus/?a=art&l=S): Jose Mari Sasieta, Zumarraga, 1955.
- [*Barren*, 4 April 1997, p. 25](https://barrena.tok-md.com/pdf/barren_0189_1997-04-04.pdf#page=25): sculpture exhibition in Elgoibar, identifies him as a Donostia artist, and describes mostly figurative sculpture.
- [*Tolosaldeko Hitza*, 5 May 2004, p. 8](https://ataria.tok-md.com/pdf/d20040505.pdf#page=8): sculpture exhibition at Aranburu in Tolosa.

Materials named in the biography also come from the three artwork emails. The signature photo came from the artist's email titled “Firma”; `originals/IMG_2578.jpeg` is private. The website uses `assets/signature-cutout.png`, a transparent cutout made from that photo with the built-in image editing tool. Prompt: “Remove the photographed paper and every shadow, border, vignette and gray texture entirely, leaving a truly transparent alpha background. Preserve the exact shape, order, spacing, irregularity, thickness variation, dots, and tilt of every original handwritten ink stroke. Make the strokes dark charcoal and clearly legible, with smooth antialiased edges and strong contrast. Do not typeset, redraw, reinterpret, complete, invent, or alter any letter.”

## Update an artwork

1. Save the original photo in `originals/`. This folder is ignored by Git because camera files can contain private metadata.
2. Make a public copy: `node scripts/strip-jpeg-metadata.mjs originals/PHOTO.jpeg assets/artworks/slug.jpg`. The script removes camera and location metadata while preserving color profiles and display orientation.
3. Add a record to `data/artworks.json` with the title and verified details. Supply `title`, `medium`, `alt`, and `description` in `es`, `eu`, and `en`. Leave unknown details out; do not infer them from the photo.
4. Add its localized URLs in `scripts/build-artwork-pages.mjs`. The build creates its gallery card and language data from the artwork record.
5. Run `node --check app.js`, `node scripts/check-content.mjs`, and `node scripts/build.mjs`.
6. Preview with `python3 -m http.server 4173 --directory dist`, including the artwork pages and mobile layout.
7. Commit the source changes to `source` in the `jmsasieta/jmsasieta.github.io` repository.
8. Copy the contents of `dist/` into a checkout of that repository's `main` branch, preserving `.nojekyll`, then commit and push `main`. GitHub Pages publishes the branch automatically.

The home, archive, biography, and contact templates are `index.html`, `obra.html`, `artista.html`, and `contacto.html`. The build fills the archive gallery and artwork details from `data/artworks.json`; translated interface text is in `app.js`. The contact address is in `contacto.html`, `obra.html`, and `data/site.json`; update all three together. The biography copy is in `app.js` and `artista.html`. Font files and licenses are in `assets/fonts/`.

If opening the project folder directly, its page files redirect to the generated `dist/` pages. Run the build first after changing artwork or layout. The public website is `https://jmsasieta.github.io/`.

## GitHub Pages

The public `jmsasieta/jmsasieta.github.io` repository uses Settings → Pages → Deploy from a branch → `main` → `/ (root)`. The build generates `sitemap.xml` with all four top-level pages and all artwork URLs, plus `robots.txt`. The artwork pages include canonical and `hreflang` links. A sitemap helps discovery but does not guarantee indexing or popularity. If the site later uses a custom domain, update the canonical and social preview URLs in the four top-level page files, `origin` in both build scripts, and Search Console.

Google Search Console verifies the URL-prefix property with the `google-site-verification` meta tag in `index.html`; keep that tag in future builds. Submit `https://jmsasieta.github.io/sitemap.xml` in Search Console after publication. The private Umami dashboard uses the website ID in `data/site.json`. The tracker loads on the public site, while local previews skip it.

The artwork detail view offers a piece-specific email inquiry. Before describing a work as available or adding a price, confirm that information with the artist. Better photographs, years and full dimensions, availability, and a longer artist statement would strengthen the public portfolio when supplied.

## Private originals

Keep camera originals in the local `originals/` folder. This folder and the generated `dist/` folder are ignored by Git. Only metadata-clean artwork copies under `assets/` belong in the public repository.
