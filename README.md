# José María Sasieta — portfolio

A static portfolio for José María Sasieta, with Spanish, Basque, and English copy. The live address is `https://jmsasieta.github.io/`. The public repository's `main` branch contains the built site; its `source` branch contains the editable project. The owner or their assistant updates artwork in `source`, builds the site, then publishes the resulting `dist/` files to `main`.

## Current works

- *Paisaje* — oil on canvas, 30 × 40 cm
- *Calas* — iron and ceramic, 60 cm high
- *Pájaro sobre animal* — bronze, 35 cm high

The artwork records come from the artist's emails. Artwork years have not been supplied, so they are not shown. Titles are translated for the Spanish, Basque, and English views.

## Biography sources

Martin confirmed that the public records below refer to his father:

- [Sortzaileak artist catalogue](https://sortzaileak.eus/?a=art&l=S): Jose Mari Sasieta, Zumarraga, 1955.
- [*Barren*, 4 April 1997, p. 25](https://barrena.tok-md.com/pdf/barren_0189_1997-04-04.pdf#page=25): sculpture exhibition in Elgoibar, identifies him as a Donostia artist, and describes mostly figurative sculpture.
- [*Tolosaldeko Hitza*, 5 May 2004, p. 8](https://ataria.tok-md.com/pdf/d20040505.pdf#page=8): sculpture exhibition at Aranburu in Tolosa.

Materials named in the biography also come from the three artwork emails. The signature photo came from the artist's email titled “Firma”; `originals/IMG_2578.jpeg` is private. The website uses `assets/signature-cutout.png`, a transparent cutout made from that photo with the built-in image editing tool. Prompt: “Remove the photographed paper and every shadow, border, vignette and gray texture entirely, leaving a truly transparent alpha background. Preserve the exact shape, order, spacing, irregularity, thickness variation, dots, and tilt of every original handwritten ink stroke. Make the strokes dark charcoal and clearly legible, with smooth antialiased edges and strong contrast. Do not typeset, redraw, reinterpret, complete, invent, or alter any letter.”

## Update an artwork

1. Save the original photo in `originals/`. This folder is ignored by Git because camera files can contain private metadata.
2. Make a public copy: `node scripts/strip-jpeg-metadata.mjs originals/PHOTO.jpeg assets/artworks/slug.jpg`. The script removes camera and location metadata while preserving color profiles and display orientation.
3. Add a record to `data/artworks.json` with the title and verified details. Supply `title`, `medium`, and `alt` in `es`, `eu`, and `en`. Leave unknown details out; do not infer them from the photo.
4. Run `node --check app.js`, `node scripts/check-content.mjs`, and `node scripts/build.mjs`.
5. Preview with `python3 -m http.server 4173 --directory dist`.
6. Commit the source changes to `source` in the `jmsasieta/jmsasieta.github.io` repository.
7. Copy the contents of `dist/` into a checkout of that repository's `main` branch, preserving `.nojekyll`, then commit and push `main`. GitHub Pages publishes the branch automatically.

The gallery and artwork detail view are generated from `data/artworks.json`. The hero image, contact address, and brief biography are in `data/site.json`.

## GitHub Pages

The public `jmsasieta/jmsasieta.github.io` repository uses Settings → Pages → Deploy from a branch → `main` → `/ (root)`. The build generates `sitemap.xml` and `robots.txt` for search discovery; a sitemap helps discovery but does not guarantee indexing or popularity. If the site later uses a custom domain, update the canonical and social preview URLs in `index.html` and `origin` in `scripts/build.mjs`.

Google Search Console verifies the URL-prefix property with the `google-site-verification` meta tag in `index.html`; keep that tag in future builds. The private Umami dashboard uses the website ID in `data/site.json`. The tracker loads on the public site, while local previews skip it.

The artwork detail view offers a piece-specific email inquiry. Before describing a work as available or adding a price, confirm that information with the artist. Better photographs, years and full dimensions, availability, and a longer artist statement would strengthen the public portfolio when supplied.

## Private originals

Keep camera originals in the local `originals/` folder. This folder and the generated `dist/` folder are ignored by Git. Only metadata-clean artwork copies under `assets/` belong in the public repository.
