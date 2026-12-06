// Makes the square home-screen icons for the installable storefront (docs/approvals/install-app-approval.md)
// from omp-logo-mark-transparent.png: the mark is placed, unchanged, centred on a white square.
// Usage: node app-icons.cjs <path-to-sharp> <output-dir>
const path = require("node:path");
const sharp = require(process.argv[2]);
const out = process.argv[3];
const mark = path.join(__dirname, "omp-logo-mark-transparent.png");

const icons = [
  // name, size, share of the width the mark takes
  ["icon-192.png", 192, 0.8],
  ["icon-512.png", 512, 0.8],
  // Maskable: Android may crop to a circle, so the mark stays inside the central safe zone.
  ["icon-maskable-512.png", 512, 0.62],
  ["apple-touch-icon.png", 180, 0.78],
];

(async () => {
  for (const [name, size, share] of icons) {
    const logo = await sharp(mark).resize({ width: Math.round(size * share), fit: "inside" }).png().toBuffer();
    await sharp({ create: { width: size, height: size, channels: 4, background: "#FFFFFF" } })
      .composite([{ input: logo, gravity: "center" }])
      .png()
      .toFile(path.join(out, name));
    console.log(name, size);
  }
})();
