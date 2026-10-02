#!/usr/bin/env node
// Generates the social cards (public/og/<locale>.png) from the same palette and
// copy as the site. Not part of the build: re-run `pnpm og` and commit the PNGs
// whenever the headline or palette changes.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'og');
mkdirSync(out, { recursive: true });

const W = 1200, H = 630;
const cards = {
  en: { lines: ['Your data has meaning.', 'Let AI understand it.'], sub: ['Investigate connected data with AI', 'that knows what it means.'], unit: 'Sales per million people', cta: 'Ask DataTug →' },
  ru: { lines: ['У ваших данных есть смысл.', 'Пусть ИИ его поймёт.'], sub: ['Исследуйте связанные данные вместе', 'с ИИ, который понимает их смысл.'], unit: 'Продажи на миллион жителей', cta: 'Спросить DataTug →' },
};
// Snapshot of the real demo result (top five): see src/mock/results.ts
const bars = [['Ireland', 8.318], ['Czech Republic', 8.289], ['Finland', 7.371], ['Canada', 7.298], ['Portugal', 7.149]];

const svg = (c) => {
  const max = bars[0][1];
  const rows = bars
    .map(([n, v], i) => {
      const y = 398 + i * 36;
      const w = Math.round((v / max) * 130);
      return `<text x="752" y="${y + 15}" font-family="Helvetica, Arial, sans-serif" font-size="17" fill="#0e1d30">${n}</text>
      <rect x="900" y="${y}" width="${w}" height="18" rx="4" fill="#19a883"/>
      <text x="${900 + w + 10}" y="${y + 15}" font-family="Helvetica, Arial, sans-serif" font-size="16" font-weight="700" fill="#435468">${v.toFixed(1)}</text>`;
    })
    .join('');
  const grid = Array.from({ length: 22 }, (_, i) => `<line x1="${i * 56}" y1="0" x2="${i * 56}" y2="${H}" stroke="#0e1d30" stroke-opacity=".06"/>`).join('') +
    Array.from({ length: 12 }, (_, i) => `<line x1="0" y1="${i * 56}" x2="${W}" y2="${i * 56}" stroke="#0e1d30" stroke-opacity=".06"/>`).join('');
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${W}" height="${H}" fill="#f3f3ed"/>${grid}
  <g transform="translate(72 70)"><path d="M0 0" />
    <ellipse cx="14.5" cy="6.4" rx="3.6" ry="1.5" fill="#0a7560" transform="scale(1.5)"/>
    <path transform="scale(1.5)" d="M10.9 6.4v6.2c0 .83 1.61 1.5 3.6 1.5s3.6-.67 3.6-1.5V6.4c0 .83-1.61 1.5-3.6 1.5s-3.6-.67-3.6-1.5z M7 14.5h14.2l1.6 3.1H7z M3.5 19h25l-3.6 7H7.1z" fill="#0e1d30"/>
    <text x="64" y="38" font-family="Helvetica, Arial, sans-serif" font-size="34" font-weight="700" fill="#0e1d30">DataTug<tspan fill="#0a7560">.ai</tspan></text></g>
  <text x="72" y="215" font-family="Georgia, 'Times New Roman', serif" font-size="62" fill="#0e1d30" letter-spacing="-1.2">${c.lines[0]}</text>
  <text x="72" y="290" font-family="Georgia, 'Times New Roman', serif" font-size="62" fill="#0e1d30" letter-spacing="-1.2">${c.lines[1]}</text>
  <text x="72" y="372" font-family="Helvetica, Arial, sans-serif" font-size="24" fill="#435468">${c.sub[0]}</text>
  <text x="72" y="406" font-family="Helvetica, Arial, sans-serif" font-size="24" fill="#435468">${c.sub[1]}</text>
  <rect x="72" y="470" width="248" height="62" rx="31" fill="#0a7560"/>
  <text x="196" y="509" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="24" font-weight="700" fill="#ffffff">${c.cta}</text>
  <g><rect x="728" y="330" width="400" height="248" rx="18" fill="#fbfbf8" stroke="#bfc5b4"/>
    <text x="752" y="368" font-family="Helvetica, Arial, sans-serif" font-size="17" font-weight="700" fill="#0e1d30">${c.unit}</text>${rows}</g>
</svg>`;
};

for (const [code, card] of Object.entries(cards)) {
  await sharp(Buffer.from(svg(card))).png().toFile(join(out, `${code}.png`));
  console.log('wrote', join(out, `${code}.png`));
}
