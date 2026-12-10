/**
 * Composes OMP brand-kit product photos: brand artwork (art.cjs, real logo files inside) laid onto
 * generated empty backgrounds or blank mockups. Items get stack edges and soft shadows, or a
 * multiply blend when printed onto a blank surface in a mockup.
 * Usage: node brand-photos.cjs <scenes.json> <art-dir> <mock-dir> <out-dir> [scene...]
 */
const path = require("node:path");
const fs = require("node:fs");
const sharp = require(process.env.SHARP || path.join(__dirname, "../../../../../omp-storefront/node_modules/sharp"));
const [, , scenesFile, artDir, mockDir, outDir, ...only] = process.argv;

async function piece(it) {
  const src = path.join(artDir, `${it.art}.png`);
  const meta = await sharp(src).metadata();
  const w = Math.round(it.w);
  const h = Math.round(it.h ?? (it.w * meta.height) / meta.width);
  let art = await sharp(src).resize(w, h, { fit: "fill" }).ensureAlpha().png().toBuffer();
  if (it.stack) {
    // Sheets underneath, each 2-3 px further down and right, slightly darker at the edge.
    const n = it.stack, pad = n * 3;
    const base = sharp({ create: { width: w + pad, height: h + pad, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } });
    const under = await sharp(art).modulate({ brightness: 0.86 }).png().toBuffer();
    const layers = [];
    for (let i = n; i >= 1; i--) layers.push({ input: under, left: i * 3, top: i * 3 });
    layers.push({ input: art, left: 0, top: 0 });
    art = await base.composite(layers).png().toBuffer();
  }
  if (it.opacity != null) {
    // Ink on dark fabric: keep the print slightly see-through so the weave shows.
    art = await sharp(art).composite([{ input: Buffer.from([255, 255, 255, Math.round(255 * it.opacity)]), raw: { width: 1, height: 1, channels: 4 }, tile: true, blend: "dest-in" }]).png().toBuffer();
  }
  if (it.rot) art = await sharp(art).rotate(it.rot, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return art;
}

async function shadowOf(buf, blur, opacity) {
  const { width, height } = await sharp(buf).metadata();
  const alpha = await sharp(buf).extractChannel("alpha").toBuffer();
  const black = await sharp({ create: { width, height, channels: 3, background: "#000" } }).joinChannel(alpha).png().toBuffer();
  const m = 40;
  return sharp(black)
    .extend({ top: m, bottom: m, left: m, right: m, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .blur(blur)
    .composite([{ input: Buffer.from([0, 0, 0, Math.round(255 * opacity)]), raw: { width: 1, height: 1, channels: 4 }, tile: true, blend: "dest-in" }])
    .png()
    .toBuffer();
}

(async () => {
  const scenes = JSON.parse(fs.readFileSync(scenesFile, "utf8"));
  for (const [name, sc] of Object.entries(scenes)) {
    if (only.length && !only.includes(name)) continue;
    const bg = path.join(mockDir, sc.bg);
    const { width: BW, height: BH } = await sharp(bg).metadata();
    const layers = [];
    for (const it of sc.items) {
      const art = await piece(it);
      const { width, height } = await sharp(art).metadata();
      const left = Math.round(it.cx - width / 2), top = Math.round(it.cy - height / 2);
      if (it.shadow !== false && it.blend !== "multiply") {
        const soft = await shadowOf(art, 16, 0.22), contact = await shadowOf(art, 2.5, 0.28);
        layers.push({ input: soft, left: left - 40 + 10, top: top - 40 + 16 });
        layers.push({ input: contact, left: left - 40 + 1, top: top - 40 + 2 });
      }
      layers.push({ input: art, left, top, blend: it.blend ?? "over" });
    }
    const placed = layers.map((l) => ({ ...l, left: Math.max(-2000, l.left), top: Math.max(-2000, l.top) }));
    // Crop anything hanging off the canvas: composite onto an oversized canvas, then extract.
    const M = 600;
    const big = await sharp(bg)
      .extend({ top: M, bottom: M, left: M, right: M, background: "#000" })
      .png()
      .toBuffer()
      .then((ext) => sharp(ext).composite(placed.map((l) => ({ ...l, left: l.left + M, top: l.top + M }))).png().toBuffer())
      .then((comp) => sharp(comp).extract({ left: M, top: M, width: BW, height: BH }).png().toBuffer());
    let out = sharp(big);
    if (sc.size) out = out.resize(sc.size[0], sc.size[1], { fit: "cover" });
    else if (sc.width) out = out.resize({ width: sc.width });
    await out.png({ compressionLevel: 9 }).toFile(path.join(outDir, `${name}.png`));
    console.log("composed", name);
  }
})();
