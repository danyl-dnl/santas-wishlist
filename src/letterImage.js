import { money } from './data.js';

const WIDTH = 900;
const INK = '#111827';
const MUTED = '#6b7280';
const RED = '#c62828';
const BORDER = '#e5e7eb';
const BODY_FONT = 'Inter, system-ui, sans-serif';
const HEADING_FONT = '"Plus Jakarta Sans", Inter, system-ui, sans-serif';

// Split long words too, so even an unbroken gift name stays inside the image.
export function wrapText(context, text, maxWidth) {
  const lines = [];
  for (const paragraph of String(text).split('\n')) {
    if (!paragraph) { lines.push(''); continue; }
    let line = '';
    for (const word of paragraph.split(/\s+/)) {
      const candidate = line ? line + ' ' + word : word;
      if (context.measureText(candidate).width <= maxWidth) { line = candidate; continue; }
      if (line) { lines.push(line); line = ''; }
      for (const character of Array.from(word)) {
        if (line && context.measureText(line + character).width > maxWidth) {
          lines.push(line); line = '';
        }
        line += character;
      }
    }
    lines.push(line);
  }
  return lines;
}

export function letterFilename(name) {
  const normalized = name.normalize('NFKC').trim().replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
  const safeName = Array.from(normalized).slice(0, 60).join('');
  return `santa-letter-${safeName || 'wishlist'}.png`;
}

function roundedRect(ctx, x, y, width, height, radius, fill, stroke) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
}

export async function createLetterPng({ name, gifts, score, letter }) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Image export is unavailable in this browser.');
  const commands = [];
  let y = 64;
  function text(value, x, top, font, color = INK) {
    commands.push(() => {
      ctx.font = font; ctx.fillStyle = color; ctx.textBaseline = 'top';
      ctx.fillText(value, x, top);
    });
  }
  function paragraph(value, x, width, font, lineHeight, color = INK) {
    ctx.font = font;
    for (const line of wrapText(ctx, value, width)) {
      if (line) text(line, x, y, font, color);
      y += lineHeight;
    }
  }
  function rule(top) {
    commands.push(() => {
      ctx.fillStyle = BORDER; ctx.fillRect(64, top, WIDTH - 128, 1);
    });
  }
  text('Santa’s Wishlist', 64, y, `600 36px ${HEADING_FONT}`, RED);
  y += 54;
  text('A letter from Santa', 64, y, `600 26px ${HEADING_FONT}`);
  y += 44;
  rule(y); y += 24;
  paragraph(letter, 64, WIDTH - 128, `400 19px ${BODY_FONT}`, 27);
  y += 24;
  rule(y); y += 24;
  text('Wishlist', 64, y, `600 26px ${HEADING_FONT}`);
  y += 42;
  for (const [index, gift] of gifts.entries()) {
    const top = y;
    const price = money(gift.price);
    ctx.font = `600 19px ${BODY_FONT}`;
    const priceWidth = ctx.measureText(price).width;
    const nameWidth = WIDTH - 128 - priceWidth - 24;
    paragraph(`${index + 1}. ${gift.name}`, 64, nameWidth, `600 19px ${BODY_FONT}`, 26);
    paragraph(`${gift.category} · ${gift.priority}${gift.starred ? ' · Most Wanted' : ''}`, 64, nameWidth, `400 15px ${BODY_FONT}`, 21, MUTED);
    text(price, WIDTH - 64 - priceWidth, top, `600 19px ${BODY_FONT}`);
    y += 12; rule(y); y += 12;
  }
  const total = gifts.reduce((sum, gift) => sum + gift.price, 0);
  y += 12;
  text('Total', 64, y, `500 16px ${BODY_FONT}`, MUTED);
  text('Nice score', 470, y, `500 16px ${BODY_FONT}`, MUTED);
  y += 25;
  text(money(total), 64, y, `600 25px ${HEADING_FONT}`);
  text(`${Math.round(score)}/100`, 470, y, `600 25px ${HEADING_FONT}`);
  y += 48;
  text(`Prepared for ${name}`, 64, y, `400 14px ${BODY_FONT}`, MUTED);
  y += 40;
  const height = Math.ceil(y + 24);
  // Keep long wishlists within common canvas limits while retaining every row.
  const scale = Math.min(2, 8192 / height, Math.sqrt(16000000 / (WIDTH * height)));
  canvas.width = Math.max(1, Math.floor(WIDTH * scale));
  canvas.height = Math.max(1, Math.floor(height * scale));
  ctx.scale(scale, scale);
  ctx.fillStyle = '#f7f7f8'; ctx.fillRect(0, 0, WIDTH, height);
  roundedRect(ctx, 24, 24, WIDTH - 48, height - 48, 12, '#ffffff', BORDER);
  for (const draw of commands) draw();
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Could not create the PNG.')), 'image/png');
  });
}

export async function downloadLetter(snapshot) {
  const blob = await createLetterPng(snapshot);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = letterFilename(snapshot.name);
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Allow the browser time to consume the object URL.
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
