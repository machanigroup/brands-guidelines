/** Weight and style straight from a font file's tables (fvar for variable fonts, OS/2 otherwise). */
import { readFileSync } from 'node:fs';

export interface FontInfo { weight: string; italic: boolean; variable: boolean }

export function fontInfo(path: string): FontInfo {
  const buf = readFileSync(path);
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const tables = new Map<string, number>();
  const count = view.getUint16(4);
  for (let i = 0; i < count; i++) {
    const rec = 12 + i * 16;
    tables.set(buf.subarray(rec, rec + 4).toString('latin1'), view.getUint32(rec + 8));
  }
  const os2 = tables.get('OS/2');
  if (os2 === undefined) throw new Error(`${path}: no OS/2 table`);
  const italic = (view.getUint16(os2 + 62) & 1) === 1;
  const fvar = tables.get('fvar');
  if (fvar !== undefined) {
    const axesOffset = view.getUint16(fvar + 4);
    const axisCount = view.getUint16(fvar + 8);
    const axisSize = view.getUint16(fvar + 10);
    for (let i = 0; i < axisCount; i++) {
      const a = fvar + axesOffset + i * axisSize;
      if (buf.subarray(a, a + 4).toString('latin1') === 'wght') {
        const min = view.getInt32(a + 4) / 65536;
        const max = view.getInt32(a + 12) / 65536;
        return { weight: `${min} ${max}`, italic, variable: true };
      }
    }
  }
  return { weight: String(view.getUint16(os2 + 4)), italic, variable: fvar !== undefined };
}
