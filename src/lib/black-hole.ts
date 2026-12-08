/**
 * ASCII black hole, 84 x 42 characters. Pure and deterministic: the server
 * renders frame(0, REST_HOLE, REST_SWIRL) so the art shows without JS, and the
 * client component then animates it by calling this same function.
 *
 * t     time in ms (drives the streaks flowing round the disk)
 * hc    where the hole sits, as an offset from the centre
 * sw    swirl: pointer position (-1..1) and strength s (0 = none)
 */
export type Point = { x: number; y: number };
export type Swirl = Point & { s: number };

export const REST_HOLE: Point = { x: 0, y: 0 };
export const REST_SWIRL: Swirl = { x: 0, y: 0, s: 0 };

const W = 84;
const H = 42;
const CHARS = " .`:-=+*%#@";
const RS = 0.27;

function ch(v: number) {
  const c = Math.max(0, Math.min(1, v));
  return CHARS.charAt(Math.round(c * (CHARS.length - 1)));
}

export function frame(t: number, hc: Point, sw: Swirl): string {
  const out: string[] = [];
  for (let j = 0; j < H; j++) {
    let row = "";
    for (let i = 0; i < W; i++) {
      let x = ((i - W / 2 + 0.5) / (W / 2)) * 0.8;
      let y = ((j - H / 2 + 0.5) / (H / 2)) * 0.8;
      if (sw.s > 0.01) {
        const px = sw.x * 0.8;
        const py = sw.y * 0.8;
        const dx = x - px;
        const dy = y - py;
        const a = sw.s * Math.exp(-(dx * dx + dy * dy) / 0.045);
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        x = px + dx * ca - dy * sa;
        y = py + dx * sa + dy * ca;
      }
      x -= hc.x;
      y -= hc.y;
      const r = Math.sqrt(x * x + y * y);
      let v = 0;
      if (r > RS && r < RS + 0.2) {
        const q = (r - RS) / 0.2;
        const ang = Math.atan2(y, x);
        v = Math.max(
          v,
          Math.pow(1 - q, 1.6) * (0.55 + 0.45 * Math.abs(Math.sin(ang))) * (0.85 + 0.15 * (-x / r)),
        );
      }
      if (r >= RS && r < RS + 0.035) v = Math.max(v, 0.98);
      const u = Math.sqrt(x * x + (y / 0.19) * (y / 0.19));
      const inDisk = u > 0.36 && u < 1;
      if (inDisk) {
        const k = (u - 0.36) / 0.64;
        const dv = Math.pow(1 - k, 0.9) * (0.75 + 0.25 * -x) + 0.08 * Math.sin(u * 40 + x * 6 - t * 0.004);
        if (!(y < 0 && r < RS + 0.035)) v = Math.max(v, dv);
      }
      if (r < RS && !(inDisk && y > 0)) v = 0;
      if (v <= 0.02) {
        if (r > RS + 0.25) {
          const h = ((i * 73856093) ^ (j * 19349663)) % 113;
          row += h === 0 ? "." : h === 1 && r > 0.6 ? "+" : " ";
        } else row += " ";
      } else row += ch(v);
    }
    out.push(row.replace(/\s+$/, ""));
  }
  return out.join("\n");
}
