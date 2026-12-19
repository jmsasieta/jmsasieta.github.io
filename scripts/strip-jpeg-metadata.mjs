import { readFileSync, writeFileSync } from "node:fs";

const [inputPath, outputPath] = process.argv.slice(2);
if (!inputPath || !outputPath) {
  console.error("Usage: node scripts/strip-jpeg-metadata.mjs input.jpg output.jpg");
  process.exit(1);
}

const bytes = readFileSync(inputPath);
if (bytes[0] !== 0xff || bytes[1] !== 0xd8) {
  throw new Error("Input is not a JPEG file.");
}

const chunks = [bytes.subarray(0, 2)];
let position = 2;
let foundImageData = false;
let orientation = 1;

function readOrientation(segment) {
  if (segment.toString("ascii", 0, 6) !== "Exif\0\0") return null;
  const tiff = 6;
  const endian = segment.toString("ascii", tiff, tiff + 2);
  if (endian !== "II" && endian !== "MM") return null;
  const little = endian === "II";
  const read16 = (offset) => little ? segment.readUInt16LE(offset) : segment.readUInt16BE(offset);
  const read32 = (offset) => little ? segment.readUInt32LE(offset) : segment.readUInt32BE(offset);
  if (read16(tiff + 2) !== 42) return null;
  const ifd = tiff + read32(tiff + 4);
  if (ifd + 2 > segment.length) return null;
  const count = read16(ifd);
  for (let index = 0; index < count; index++) {
    const entry = ifd + 2 + index * 12;
    if (entry + 12 > segment.length) return null;
    if (read16(entry) === 0x0112 && read16(entry + 2) === 3 && read32(entry + 4) === 1) {
      const value = read16(entry + 8);
      return value >= 1 && value <= 8 ? value : null;
    }
  }
  return null;
}

function orientationSegment(value) {
  // Keep only the display orientation. No camera, date, or GPS tags survive.
  const payload = Buffer.alloc(32);
  payload.write("Exif\0\0", 0, "ascii");
  payload.write("II", 6, "ascii");
  payload.writeUInt16LE(42, 8);
  payload.writeUInt32LE(8, 10);
  payload.writeUInt16LE(1, 14);
  payload.writeUInt16LE(0x0112, 16);
  payload.writeUInt16LE(3, 18);
  payload.writeUInt32LE(1, 20);
  payload.writeUInt16LE(value, 24);
  const header = Buffer.from([0xff, 0xe1, 0x00, payload.length + 2]);
  return Buffer.concat([header, payload]);
}

while (position < bytes.length) {
  const markerStart = position;
  if (bytes[position++] !== 0xff) throw new Error("Invalid JPEG marker.");
  while (bytes[position] === 0xff) position++;
  const marker = bytes[position++];

  if (marker === 0xda) {
    chunks.push(bytes.subarray(markerStart));
    foundImageData = true;
    break;
  }
  if (marker === 0xd9) {
    chunks.push(bytes.subarray(markerStart, position));
    break;
  }
  if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
    chunks.push(bytes.subarray(markerStart, position));
    continue;
  }

  if (position + 2 > bytes.length) throw new Error("Truncated JPEG segment.");
  const length = bytes.readUInt16BE(position);
  if (length < 2 || position + length > bytes.length) {
    throw new Error("Invalid JPEG segment length.");
  }
  const segmentEnd = position + length;
  if (marker === 0xe1) {
    orientation = readOrientation(bytes.subarray(position + 2, segmentEnd)) ?? orientation;
  }
  // EXIF (APP1), Photoshop/IPTC (APP13), and comments may contain private
  // camera, date, and location information. Keep ICC profiles (APP2) for color.
  if (marker !== 0xe1 && marker !== 0xed && marker !== 0xfe) {
    chunks.push(bytes.subarray(markerStart, segmentEnd));
  }
  position = segmentEnd;
}

if (!foundImageData) throw new Error("JPEG image data was not found.");
if (orientation !== 1) chunks.splice(1, 0, orientationSegment(orientation));
writeFileSync(outputPath, Buffer.concat(chunks));
console.log(`Saved privacy-clean JPEG: ${outputPath}`);
