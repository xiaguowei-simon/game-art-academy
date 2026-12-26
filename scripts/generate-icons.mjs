import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function createMuseumIconPng(size) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  const cx = size / 2;
  const cy = size / 2;
  const s = size / 128;

  for (let y = 0; y < size; y++) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0; // filter none
    for (let x = 0; x < size; x++) {
      const idx = rowStart + 1 + x * 4;
      const nx = x / s;
      const ny = y / s;

      // Obsidian background with subtle radial electric-blue/purple museum spotlight
      const dx = (x - cx) / size;
      const dy = (y - cy * 0.85) / size;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const glow = Math.max(0, 1 - dist * 1.9);

      let r = Math.round(8 + glow * 28);
      let g = Math.round(10 + glow * 34);
      let b = Math.round(16 + glow * 64);
      const a = 255;

      // Outer subtle archival frame
      const inOuterBorder =
        ((nx >= 7 && nx <= 10) || (nx >= 118 && nx <= 121)) && ny >= 7 && ny <= 121 ||
        ((ny >= 7 && ny <= 10) || (ny >= 118 && ny <= 121)) && nx >= 7 && nx <= 121;
      if (inOuterBorder) {
        const t = (nx + ny) / 256;
        r = Math.round(79 * (1 - t) + 217 * t);
        g = Math.round(139 * (1 - t) + 164 * t);
        b = Math.round(255 * (1 - t) + 91 * t);
      }

      // Museum pediment & columns in warm archival brass (#D9A45B)
      const baseBar = ny >= 91 && ny <= 96 && nx >= 26 && nx <= 102;
      const leftCol = nx >= 34 && nx <= 39 && ny >= 44 && ny <= 93;
      const rightCol = nx >= 89 && nx <= 94 && ny >= 44 && ny <= 93;
      const roofLeft = ny >= 25 && ny <= 46 && nx >= 34 && nx <= 64 && Math.abs((ny - 26) - (64 - nx) * 0.6) < 2.6;
      const roofRight = ny >= 25 && ny <= 46 && nx >= 64 && nx <= 94 && Math.abs((ny - 26) - (nx - 64) * 0.6) < 2.6;

      if (baseBar || leftCol || rightCol || roofLeft || roofRight) {
        r = 217; g = 164; b = 91;
      }

      // Electric-blue inner arch/portal (#4F8BFF)
      const innerLeft = nx >= 49 && nx <= 53 && ny >= 58 && ny <= 91;
      const innerRight = nx >= 75 && nx <= 79 && ny >= 58 && ny <= 91;
      const innerTop = ny >= 58 && ny <= 62 && nx >= 49 && nx <= 79;
      if (innerLeft || innerRight || innerTop) {
        r = 79; g = 139; b = 255;
      }

      // Amethyst pixel-monolith keystone (#8B6CFF)
      if (nx >= 57 && nx <= 71 && ny >= 42 && ny <= 51) {
        r = 139; g = 108; b = 255;
      }

      // Center luminous dot
      const dDot = Math.hypot(nx - 64, ny - 76);
      if (dDot <= 5.2) {
        r = 79; g = 139; b = 255;
      }

      raw[idx] = r;
      raw[idx + 1] = g;
      raw[idx + 2] = b;
      raw[idx + 3] = a;
    }
  }

  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

const outDir = path.resolve(process.cwd(), 'public/icons');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'icon-192.png'), createMuseumIconPng(192));
fs.writeFileSync(path.join(outDir, 'icon-512.png'), createMuseumIconPng(512));
fs.writeFileSync(path.join(outDir, 'apple-touch-icon.png'), createMuseumIconPng(180));
console.log('Generated museum PNG icons in', outDir);
