import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const languages = ["es", "eu", "en"];
const allowedCategories = new Set(["painting", "drawing", "sculpture", "other"]);
const site = JSON.parse(readFileSync(resolve(root, "data/site.json"), "utf8"));
const artworks = JSON.parse(readFileSync(resolve(root, "data/artworks.json"), "utf8"));
const errors = [];

function requireLocalized(value, label) {
  if (!value || typeof value !== "object") {
    errors.push(`${label} must have Spanish, Basque, and English text`);
    return;
  }
  for (const language of languages) {
    if (typeof value[language] !== "string" || !value[language].trim()) {
      errors.push(`${label}.${language} is missing`);
    }
  }
}

function requireImage(path, label) {
  if (typeof path !== "string" || !/^assets\/artworks\/[a-z0-9-]+\.jpg$/.test(path)) {
    errors.push(`${label} must be a public JPEG asset`);
    return;
  }
  const fullPath = resolve(root, path);
  if (!existsSync(fullPath)) {
    errors.push(`${label} is missing: ${path}`);
    return;
  }
  // The published JPEGs should contain no camera, GPS, or Photoshop metadata.
  const image = readFileSync(fullPath);
  if (image[0] !== 0xff || image[1] !== 0xd8) {
    errors.push(`${label} is not a JPEG`);
    return;
  }
  let position = 2;
  let orientationSegments = 0;
  while (position < image.length && image[position] === 0xff) {
    while (image[position] === 0xff) position++;
    const marker = image[position++];
    if (marker === 0xda || marker === 0xd9) break;
    const length = image.readUInt16BE(position);
    if (length < 2 || position + length > image.length) {
      errors.push(`${label} contains an invalid JPEG segment`);
      return;
    }
    if (marker === 0xe1) {
      const payload = image.subarray(position + 2, position + length);
      // The one permitted EXIF form has only the display orientation tag.
      const minimalOrientation = payload.length === 32
        && payload.toString("ascii", 0, 6) === "Exif\0\0"
        && payload.readUInt16LE(14) === 1
        && payload.readUInt16LE(16) === 0x0112;
      if (!minimalOrientation) errors.push(`${label} contains EXIF metadata`);
      orientationSegments++;
    }
    if (marker === 0xed || marker === 0xfe) errors.push(`${label} contains private metadata`);
    position += length;
  }
  if (orientationSegments > 1) errors.push(`${label} has multiple EXIF segments`);
}

if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.contactEmail || "")) {
  errors.push("site.contactEmail is missing or invalid");
}
requireLocalized(site.bio, "site.bio");
requireLocalized(site.heroImageAlt, "site.heroImageAlt");
requireImage(site.heroImage, "site.heroImage");
const signature = readFileSync(resolve(root, "assets/signature-cutout.png"));
if (signature.toString("hex", 0, 8) !== "89504e470d0a1a0a" || signature.toString("ascii", 12, 16) !== "IHDR" || signature[25] !== 6) {
  errors.push("Signature must be a transparent RGBA PNG");
}

if (!Array.isArray(artworks) || artworks.length === 0) {
  errors.push("At least one artwork is required");
} else {
  const ids = new Set();
  for (const [index, work] of artworks.entries()) {
    const label = `artworks[${index}]`;
    if (!work || typeof work !== "object") {
      errors.push(`${label} must be an object`);
      continue;
    }
    if (typeof work.id !== "string" || !/^[a-z0-9-]+$/.test(work.id) || ids.has(work.id)) {
      errors.push(`${label}.id is missing, invalid, or repeated`);
    }
    ids.add(work.id);
    if (!allowedCategories.has(work.category)) errors.push(`${label}.category is invalid`);
    requireLocalized(work.title, `${label}.title`);
    requireLocalized(work.medium, `${label}.medium`);
    requireLocalized(work.alt, `${label}.alt`);
    if (work.description !== undefined) requireLocalized(work.description, `${label}.description`);
    requireImage(work.image, `${label}.image`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`Checked ${artworks.length} artworks, three languages, links, and image privacy.`);
