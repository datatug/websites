// Turns the painted sources in art/illustrations/ (generated PNGs stored as q95 WebP) into the AVIF + WebP files
// the home page serves from public/illustrations/. Re-run after replacing a source:
//
//   node apps/io/scripts/optimise-illustrations.mjs
//
// sharp is not a dependency of this app; it is resolved from the workspace's
// pnpm store (Astro's image service pulls it in), so no lockfile change is needed.
import { createRequire } from 'node:module';
import { readdirSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const appDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
function loadSharp() {
  try { return require('sharp'); } catch {}
  const store = join(appDir, '..', '..', 'node_modules', '.pnpm');
  const hit = readdirSync(store).filter((d) => d.startsWith('sharp@')).sort().pop();
  if (!hit) throw new Error('sharp not found: run pnpm install at the workspace root');
  return require(join(store, hit, 'node_modules', 'sharp'));
}
const sharp = loadSharp();
const srcDir = join(appDir, 'art', 'illustrations');
const outDir = join(appDir, 'public', 'illustrations');
mkdirSync(outDir, { recursive: true });
const WHITE = { r: 255, g: 255, b: 255 };

// box: [w, h] of the 1x slot the page reserves. The subject is trimmed of its
// white margin and fitted inside that box on white, so CSS can blend it with
// `mix-blend-mode: multiply`. `extract` crops a region (fractions of the source)
// before anything else; `cover` fills the box instead of fitting inside it.
// `cut` removes the white paper around the subject (flood fill from the edges,
// so white inside the subject survives) for art that sits on top of other paint.
const jobs = [
  { name: 'tug', src: 'tug.webp', cut: true, box: [210, 140], widths: [110, 150, 210, 300, 420] },
  { name: 'lighthouse', src: 'lighthouse.webp', box: [120, 120], widths: [96, 120, 192, 240] },
  { name: 'buoy', src: 'buoy.webp', box: [84, 126], widths: [84, 168] },
  { name: 'containers', src: 'containers.webp', box: [230, 153], widths: [230, 460] },
  { name: 'waterline', src: 'waterline.webp', extract: { top: 0.56, height: 0.44 }, cover: true, trim: false, box: [1440, 232], widths: [780, 1440, 2072], quality: 46 },
  { name: 'horizon', src: 'horizon.webp', cover: true, trim: false, box: [1080, 720], widths: [640, 1080, 1536], quality: 42 },
  ...['connect', 'explore', 'query', 'analyse', 'ai-chat', 'share'].map((slug, i) => ({
    name: 'icon-' + slug, src: 'icons.webp', cell: { col: i % 3, row: Math.floor(i / 3), cols: 3, rows: 2 }, box: [96, 72], widths: [96, 192],
  })),
];

// Flood-fills near-white from the image border and turns it transparent, with a
// soft ramp so dry-brush edges keep their texture.
async function cutOut(buf) {
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const lum = (i) => Math.min(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]);
  const seen = new Uint8Array(W * H);
  const stack = [];
  for (let x = 0; x < W; x++) stack.push(x, x + (H - 1) * W);
  for (let y = 0; y < H; y++) stack.push(y * W, y * W + W - 1);
  while (stack.length) {
    const i = stack.pop();
    if (seen[i] || lum(i) < 200) continue;
    seen[i] = 1;
    // 255 -> fully clear, 200 -> opaque; foam and spray fade instead of popping.
    data[i * 4 + 3] = Math.round(Math.min(1, Math.max(0, (250 - lum(i)) / 50)) * 255);
    if (lum(i) < 236) continue; // do not travel through tinted paint
    const x = i % W;
    if (x > 0) stack.push(i - 1);
    if (x < W - 1) stack.push(i + 1);
    if (i >= W) stack.push(i - W);
    if (i < W * (H - 1)) stack.push(i + W);
  }
  return sharp(data, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
}
// Generated "white" paper is slightly off-white, which shows as a faint box under
// multiply. Push near-white to pure white, easing in so pale washes survive.
async function whiten(buf) {
  const { data, info } = await sharp(buf).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 3) {
    const m = Math.min(data[i], data[i + 1], data[i + 2]);
    if (m <= 226) continue;
    const t = Math.min(1, (m - 226) / 16);
    for (let c = 0; c < 3; c++) data[i + c] = Math.round(data[i + c] + (255 - data[i + c]) * t);
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } }).png().toBuffer();
}
const CLEAR = { r: 255, g: 255, b: 255, alpha: 0 };

let total = 0;
for (const job of jobs) {
  let img = sharp(join(srcDir, job.src)).flatten({ background: WHITE });
  const meta = await sharp(join(srcDir, job.src)).metadata();
  if (job.extract) {
    img = img.extract({ left: 0, width: meta.width, top: Math.round(meta.height * job.extract.top), height: Math.floor(meta.height * job.extract.height) });
  }
  if (job.cell) {
    const cw = Math.floor(meta.width / job.cell.cols), ch = Math.floor(meta.height / job.cell.rows);
    img = img.extract({ left: cw * job.cell.col, top: ch * job.cell.row, width: cw, height: ch });
  }
  let buf = await img.png().toBuffer();
  if (job.trim !== false) buf = await sharp(buf).trim({ background: '#ffffff', threshold: 12 }).png().toBuffer();
  buf = job.cut ? await cutOut(buf) : await whiten(buf);
  const [bw, bh] = job.box;
  for (const w of job.widths) {
    const h = Math.round((w * bh) / bw);
    const base = sharp(buf).resize(w, h, { fit: job.cover ? 'cover' : 'contain', position: job.cover ? 'top' : 'centre', background: job.cut ? CLEAR : WHITE });
    for (const [ext, opts] of [['avif', { quality: job.quality ?? 52, effort: 7 }], ['webp', { quality: (job.quality ?? 52) + 24, effort: 6 }]]) {
      const file = join(outDir, `${job.name}-${w}.${ext}`);
      await base.clone()[ext](opts).toFile(file);
      const kb = statSync(file).size / 1024;
      total += kb;
      console.log(`${job.name}-${w}.${ext}`.padEnd(28), kb.toFixed(1).padStart(7), 'KB');
    }
  }
}
console.log('total', total.toFixed(0), 'KB');
