/**
 * OMP brand-kit artwork: flat print designs built from the logo's colours and its double-ring
 * motif, with the REAL logo files composited in (scaled only). No contact details are invented:
 * text lines are placeholder bars; only "Your Name" / "Designation" appear as sample labels.
 */
const path = require("node:path");
const sharp = require(process.env.SHARP || path.join(__dirname, "../../../../../omp-storefront/node_modules/sharp"));
const LOGO_DIR = process.env.LOGO_DIR || path.join(__dirname, "..");
const OUT = process.argv[2] || "art";
const C = { cyan: "#1DA9DA", violet: "#A52F83", magenta: "#D6177F", orange: "#EC934F", yellow: "#E3C032", navy: "#102747", grey: "#C9D1DB", ink: "#5B6B80" };
const FONT = "Montserrat, Poppins, Helvetica, Arial, sans-serif";
const defs = `<defs>
  <linearGradient id="cmy" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="${C.cyan}"/><stop offset=".35" stop-color="${C.violet}"/>
    <stop offset=".55" stop-color="${C.magenta}"/><stop offset=".78" stop-color="${C.orange}"/><stop offset="1" stop-color="${C.yellow}"/>
  </linearGradient>
  <linearGradient id="cmyd" x1="0" y1="1" x2="1" y2="0">
    <stop offset="0" stop-color="${C.cyan}"/><stop offset=".4" stop-color="${C.violet}"/>
    <stop offset=".6" stop-color="${C.magenta}"/><stop offset="1" stop-color="${C.yellow}"/>
  </linearGradient>
</defs>`;
/** The logo's double outline, as concentric ring pairs. */
const rings = (cx, cy, r0, n, step, sw, opacity = 1, grad = "cmyd") =>
  Array.from({ length: n }, (_, i) => {
    const r = r0 + i * step;
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="url(#${grad})" stroke-width="${sw}" opacity="${opacity}"/>
            <circle cx="${cx}" cy="${cy}" r="${r + sw * 2.2}" fill="none" stroke="url(#${grad})" stroke-width="${sw * 0.45}" opacity="${opacity}"/>`;
  }).join("");
const bar = (x, y, w, h, fill = C.grey, rx = h / 2, op = 1) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" opacity="${op}"/>`;
const text = (x, y, s, size, weight, fill, anchor = "start", ls = 0) =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" letter-spacing="${ls}">${s}</text>`;
const svg = (w, h, body, bg = "#FFFFFF") =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${defs}${bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : ""}${body}</svg>`);
const logo = async (kind, width) => {
  const file = { full: "omp-logo-transparent.png", mark: "omp-logo-mark-transparent.png", compact: "omp-logo-compact-transparent.png" }[kind];
  const buf = await sharp(path.join(LOGO_DIR, file)).resize({ width: Math.round(width) }).png().toBuffer();
  const m = await sharp(buf).metadata();
  return { buf, w: m.width, h: m.height };
};
/** Render an SVG and place logos ({kind, cx, cy, width}) on top. */
async function render(name, w, h, body, logos = [], bg) {
  const layers = [];
  for (const l of logos) {
    const g = await logo(l.kind, l.width);
    layers.push({ input: g.buf, left: Math.round(l.cx - g.w / 2), top: Math.round(l.cy - g.h / 2) });
  }
  await sharp(svg(w, h, body, bg)).composite(layers).png().toFile(path.join(OUT, `${name}.png`));
}
const textLines = (x, y, widths, gap, h = 12, fill = "#DCE2E9") => widths.map((w, i) => bar(x, y + i * gap, w, h, fill)).join("");

(async () => {
  // Visiting card front, 3.5 × 2 in
  await render("card-front", 1050, 600,
    rings(1050, 0, 90, 3, 46, 5, 0.35) +
    `<rect x="498" y="120" width="5" height="360" rx="2.5" fill="url(#cmy)"/>` +
    text(545, 215, "Your Name", 50, 700, C.navy) + text(547, 258, "DESIGNATION", 20, 600, C.ink, "start", 3) +
    [C.cyan, C.magenta, C.yellow].map((c, i) => `<circle cx="556" cy="${338 + i * 52}" r="11" fill="${c}"/>` + bar(582, 332 + i * 52, [300, 250, 280][i], 12)).join("") +
    `<rect x="0" y="584" width="1050" height="16" fill="url(#cmy)"/>`,
    [{ kind: "full", cx: 265, cy: 290, width: 380 }]);
  // Visiting card back
  await render("card-back", 1050, 600,
    rings(1050, 600, 170, 5, 60, 7, 0.95) + rings(0, 0, 60, 2, 50, 5, 0.6) +
    `<rect x="265" y="190" width="520" height="220" rx="110" fill="#FFFFFF"/>`,
    [{ kind: "mark", cx: 525, cy: 300, width: 380 }], C.navy);
  // Letterhead (A4 portrait, cropped to the mockup's ratio)
  const LW = 1240, LH = 1663;
  await render("letterhead", LW, LH,
    rings(LW, LH - 120, 260, 4, 70, 12, 0.1) +
    bar(840, 100, 340, 12) + bar(900, 135, 280, 12) + bar(960, 170, 220, 12) +
    `<rect x="70" y="250" width="${LW - 140}" height="6" rx="3" fill="url(#cmy)"/>` +
    bar(70, 330, 220, 14, "#C9D1DB") + bar(70, 400, 280, 14, "#C9D1DB") +
    textLines(70, 470, [1080, 1100, 1040, 1090, 620], 36) + textLines(70, 700, [1100, 1060, 1090, 980, 1070, 540], 36) + textLines(70, 966, [1090, 1050, 760], 36) +
    bar(70, 1130, 200, 14, "#C9D1DB") + bar(70, 1230, 260, 16, C.navy, 8, 0.8) + bar(70, 1262, 180, 12) +
    `<rect x="0" y="${LH - 120}" width="${LW}" height="120" fill="${C.navy}"/><rect x="0" y="${LH - 128}" width="${LW}" height="8" fill="url(#cmy)"/>` +
    bar(70, LH - 70, 260, 12, "#FFFFFF", 6, 0.45) + bar(490, LH - 70, 260, 12, "#FFFFFF", 6, 0.45) + bar(910, LH - 70, 260, 12, "#FFFFFF", 6, 0.45),
    [{ kind: "full", cx: 250, cy: 140, width: 360 }]);
  // DL envelope front (visible part below the flap)
  await render("envelope", 2200, 907,
    rings(2200, 0, 200, 4, 70, 10, 0.18) +
    bar(110, 400, 360, 16) + bar(110, 440, 300, 16) +
    bar(1250, 560, 520, 22, C.navy, 11, 0.75) + bar(1250, 610, 600, 16) + bar(1250, 650, 560, 16) + bar(1250, 690, 420, 16) +
    `<rect x="0" y="879" width="2200" height="28" fill="url(#cmy)"/>`,
    [{ kind: "full", cx: 330, cy: 210, width: 440 }]);
  // Tri-fold brochure panels (outside: flap, back, front cover)
  const PW = 1000, PH = 2340;
  await render("brochure-cover", PW, PH,
    `<rect width="${PW}" height="1350" fill="${C.navy}"/>` + rings(PW, 0, 220, 6, 90, 14, 0.95) + rings(0, 1350, 120, 3, 70, 8, 0.7) +
    `<rect x="0" y="1342" width="${PW}" height="16" fill="url(#cmy)"/>` +
    bar(180, 1830, 640, 46, C.navy, 10) + bar(230, 1910, 540, 18) + bar(280, 1950, 440, 18),
    [{ kind: "full", cx: 500, cy: 1590, width: 620 }]);
  await render("brochure-back", PW, PH,
    rings(PW / 2, 700, 160, 3, 70, 10, 0.25) + bar(200, 1100, 600, 18) + bar(240, 1140, 520, 18) + bar(300, 1180, 400, 18) +
    `<rect x="0" y="${PH - 40}" width="${PW}" height="40" fill="url(#cmy)"/>`,
    [{ kind: "mark", cx: 500, cy: 700, width: 360 }]);
  await render("brochure-flap", PW, PH,
    `<rect x="90" y="160" width="120" height="10" rx="5" fill="url(#cmy)"/>` + bar(90, 220, 560, 34, C.navy, 8, 0.85) +
    textLines(90, 320, [820, 800, 780, 820, 520], 44, 16) +
    `<rect x="90" y="640" width="${PW - 180}" height="520" rx="24" fill="#EEF1F5"/>` + rings(PW - 90, 640, 140, 3, 60, 8, 0.5) +
    bar(90, 1260, 480, 30, C.navy, 8, 0.85) + textLines(90, 1340, [820, 790, 810, 600], 44, 16) +
    bar(90, 1660, 480, 30, C.navy, 8, 0.85) + textLines(90, 1740, [800, 820, 560], 44, 16));
  // Round stickers (transparent outside the circle)
  const S = 600, mask = Buffer.from(`<svg width="${S}" height="${S}"><circle cx="300" cy="300" r="300" fill="#fff"/></svg>`);
  const sticker = async (name, body, logos, bg) => {
    await render(`${name}-sq`, S, S, body, logos, bg);
    await sharp(path.join(OUT, `${name}-sq.png`)).composite([{ input: mask, blend: "dest-in" }]).png().toFile(path.join(OUT, `${name}.png`));
  };
  await sticker("sticker-white", `<circle cx="300" cy="300" r="276" fill="none" stroke="url(#cmy)" stroke-width="22"/><circle cx="300" cy="300" r="240" fill="none" stroke="url(#cmy)" stroke-width="6"/>`, [{ kind: "mark", cx: 300, cy: 300, width: 400 }]);
  await sticker("sticker-navy", rings(600, 600, 150, 4, 60, 8, 0.95) + `<rect x="90" y="200" width="420" height="200" rx="100" fill="#fff"/>`, [{ kind: "mark", cx: 300, cy: 300, width: 330 }], C.navy);
  await sticker("sticker-gradient", `<rect width="600" height="600" fill="url(#cmyd)"/><circle cx="300" cy="300" r="225" fill="#fff"/>`, [{ kind: "mark", cx: 300, cy: 300, width: 360 }]);
  // T-shirt chest print (transparent)
  await render("tee-print", 1200, 1100,
    Array.from({ length: 4 }, (_, i) => `<path d="M ${600 - (250 + i * 70)} 520 A ${250 + i * 70} ${250 + i * 70} 0 0 1 ${600 + 250 + i * 70} 520" fill="none" stroke="url(#cmy)" stroke-width="${18 - i * 3}"/>`).join(""),
    [{ kind: "full", cx: 600, cy: 760, width: 760 }], null);

  // T-shirt print for navy fabric: arcs + the mark on a white badge (the navy wordmark would vanish)
  await render("tee-print-dark", 1200, 1000,
    Array.from({ length: 4 }, (_, i) => `<path d="M ${600 - (250 + i * 70)} 560 A ${250 + i * 70} ${250 + i * 70} 0 0 1 ${600 + 250 + i * 70} 560" fill="none" stroke="url(#cmy)" stroke-width="${18 - i * 3}"/>`).join("") +
    `<rect x="330" y="610" width="540" height="230" rx="115" fill="#fff"/>`,
    [{ kind: "mark", cx: 600, cy: 725, width: 400 }], null);
  // A5 flyer / menu card
  await render("flyer", 1240, 1754,
    `<rect width="1240" height="980" fill="${C.navy}"/>` + rings(1240, 0, 260, 6, 100, 16, 0.95) + rings(0, 980, 140, 3, 80, 9, 0.7) +
    `<rect x="0" y="972" width="1240" height="16" fill="url(#cmy)"/>` +
    bar(110, 600, 720, 64, "#FFFFFF", 14) + bar(110, 700, 560, 64, "#FFFFFF", 14) + bar(110, 810, 420, 20, "#FFFFFF", 10, 0.5) +
    textLines(110, 1130, [760, 700, 740, 520], 42, 18) +
    `<rect x="110" y="1380" width="340" height="88" rx="44" fill="url(#cmy)"/>`,
    [{ kind: "full", cx: 900, cy: 1600, width: 460 }]);
  // Kiss-cut sticker sheet (A5)
  {
    const W = 1240, H = 1754, cols = 3, rows = 4, d = 300;
    const tiles = [];
    const designs = ["sticker-white", "sticker-navy", "sticker-gradient"];
    let body = `<rect x="0" y="0" width="${W}" height="${H}" fill="#fff"/>`;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const cx = 220 + c * 400, cy = 260 + r * 410;
      body += `<circle cx="${cx}" cy="${cy}" r="${d / 2 + 14}" fill="none" stroke="#D7DCE3" stroke-width="3"/>`;
      tiles.push({ d: designs[(r + c) % 3], cx, cy });
    }
    await sharp(svg(W, H, body)).png().toFile(path.join(OUT, "sticker-sheet-base.png"));
    const layers = [];
    for (const t of tiles) layers.push({ input: await sharp(path.join(OUT, `${t.d}.png`)).resize(d, d).png().toBuffer(), left: t.cx - d / 2, top: t.cy - d / 2 });
    await sharp(path.join(OUT, "sticker-sheet-base.png")).composite(layers).png().toFile(path.join(OUT, "sticker-sheet.png"));
  }
  // DTF transfer film: translucent sheet with mirrored-free prints ganged on it
  {
    const W = 1400, H = 1000;
    const film = svg(W, H, `<rect x="0" y="0" width="${W}" height="${H}" fill="#FFFFFF" opacity=".55"/><rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="#FFFFFF" stroke-width="6" opacity=".9"/>
      <path d="M0 0 L${W * 0.35} 0 L0 ${H * 0.5} Z" fill="#FFFFFF" opacity=".25"/>`, null);
    const layers = [
      { input: await sharp(path.join(OUT, "tee-print.png")).resize(620).png().toBuffer(), left: 40, top: 120 },
      { input: await sharp(path.join(OUT, "tee-print-dark.png")).resize(560).png().toBuffer(), left: 760, top: 40 },
    ];
    const marks = ["sticker-white", "sticker-gradient", "sticker-navy"];
    for (let i = 0; i < 3; i++) layers.push({ input: await sharp(path.join(OUT, `${marks[i]}.png`)).resize(190).png().toBuffer(), left: 790 + i * 200, top: 600 });
    await sharp(film).composite(layers).png().toFile(path.join(OUT, "dtf-sheet.png"));
  }
  // Staff ID card (portrait CR80)
  await render("id-card", 640, 1010,
    `<rect width="640" height="300" fill="${C.navy}"/>` + rings(640, 0, 110, 3, 60, 8, 0.95) + `<rect x="0" y="292" width="640" height="12" fill="url(#cmy)"/>` +
    `<rect x="270" y="40" width="100" height="22" rx="11" fill="#E6EAF0"/>` +
    `<circle cx="320" cy="430" r="120" fill="#E6EAF0"/><circle cx="320" cy="400" r="48" fill="#C9D1DB"/><path d="M230 520 Q320 430 410 520 Z" fill="#C9D1DB"/>` +
    text(320, 640, "Your Name", 48, 700, C.navy, "middle") + text(320, 690, "DESIGNATION", 22, 600, C.ink, "middle", 3) +
    bar(170, 740, 300, 14) + `<rect x="0" y="990" width="640" height="20" fill="url(#cmy)"/>`,
    [{ kind: "full", cx: 320, cy: 870, width: 300 }]);
  // Press proof sheet: card fronts imposed with crop marks and a colour bar
  {
    const W = 1600, H = 1130, cw = 350, ch = 200, gx = 60, gy = 40;
    let body = "";
    const ox = 150, oy = 170;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
      const x = ox + c * (cw + gx), y = oy + r * (ch + gy);
      for (const [mx, my] of [[x, y], [x + cw, y], [x, y + ch], [x + cw, y + ch]]) {
        body += `<line x1="${mx - 18}" y1="${my}" x2="${mx - 6}" y2="${my}" stroke="#222" stroke-width="2"/><line x1="${mx + 6}" y1="${my}" x2="${mx + 18}" y2="${my}" stroke="#222" stroke-width="2"/>`;
        body += `<line x1="${mx}" y1="${my - 18}" x2="${mx}" y2="${my - 6}" stroke="#222" stroke-width="2"/><line x1="${mx}" y1="${my + 6}" x2="${mx}" y2="${my + 18}" stroke="#222" stroke-width="2"/>`;
      }
    }
    const patches = ["#00AEEF", "#EC008C", "#FFF200", "#231F20", "#7FD6F7", "#F57FC5", "#FFF87F", "#919090", C.navy, C.cyan, C.magenta, C.yellow];
    patches.forEach((p, i) => (body += `<rect x="${1430}" y="${170 + i * 72}" width="60" height="60" fill="${p}"/>`));
    body += `<circle cx="1460" cy="90" r="26" fill="none" stroke="#222" stroke-width="2"/><line x1="1424" y1="90" x2="1496" y2="90" stroke="#222" stroke-width="2"/><line x1="1460" y1="54" x2="1460" y2="126" stroke="#222" stroke-width="2"/>`;
    await sharp(svg(W, H, body)).png().toFile(path.join(OUT, "proof-base.png"));
    const card = await sharp(path.join(OUT, "card-front.png")).resize(cw, ch).png().toBuffer();
    const layers = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) layers.push({ input: card, left: ox + c * (cw + gx), top: oy + r * (ch + gy) });
    await sharp(path.join(OUT, "proof-base.png")).composite(layers).png().toFile(path.join(OUT, "proof-sheet.png"));
  }
  // Tri-fold outside spread (flap | back | cover) with soft shading at the two folds
  {
    const P = ["brochure-flap", "brochure-back", "brochure-cover"];
    const layers = P.map((n, i) => ({ input: path.join(OUT, `${n}.png`), left: i * 1000, top: 0 }));
    const fold = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="3000" height="2340"><defs>
      <linearGradient id="f" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#000" stop-opacity=".10"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>
      <rect x="940" y="0" width="120" height="2340" fill="url(#f)"/><rect x="1940" y="0" width="120" height="2340" fill="url(#f)"/></svg>`);
    layers.push({ input: fold, left: 0, top: 0 });
    await sharp({ create: { width: 3000, height: 2340, channels: 4, background: "#fff" } }).composite(layers).png().toFile(path.join(OUT, "brochure-spread.png"));
  }
  console.log("artwork done");
})();
