// Custom minimalist Bruto->Netto split-bar icon for nl-bruto-netto (#f5f3ec & #d9822b on #2f5746).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function inRoundedRect(x, y, rx, ry, rw, rh, r) {
  if (x < rx || x > rx + rw || y < ry || y > ry + rh) return false;
  const cx = Math.max(rx + r, Math.min(rx + rw - r, x));
  const cy = Math.max(ry + r, Math.min(ry + rh - r, y));
  return Math.hypot(x - cx, y - cy) <= r;
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(px - x1, py - y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len2));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const stroke = n * 0.042;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x + 0.5;
      const v = y + 0.5;
      // Top full gross bar (cream outline / fill), bottom split net + 8% vakantiegeld bar (cream + Dutch amber)
      const inTopBar = inRoundedRect(u, v, n * 0.16, n * 0.24, n * 0.68, n * 0.16, n * 0.04);
      const inNetBar = inRoundedRect(u, v, n * 0.16, n * 0.60, n * 0.44, n * 0.16, n * 0.04);
      const inVakBar = inRoundedRect(u, v, n * 0.64, n * 0.60, n * 0.20, n * 0.16, n * 0.04);
      // Downward transition arrow between gross and net
      const dStem = distToSegment(u, v, n * 0.50, n * 0.43, n * 0.50, n * 0.56);
      const dLeft = distToSegment(u, v, n * 0.44, n * 0.50, n * 0.50, n * 0.56);
      const dRight = distToSegment(u, v, n * 0.56, n * 0.50, n * 0.50, n * 0.56);
      const isArrow = Math.min(dStem, dLeft, dRight) < stroke * 0.72;
      const color = inVakBar ? 0xd9822b : (inTopBar || inNetBar || isArrow) ? 0xf5f3ec : 0x2f5746;
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
