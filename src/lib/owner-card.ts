/**
 * Draws the owner card onto a canvas. The same canvas is shown on the page
 * and exported as PNG, so the download matches what visitors see exactly.
 */
export const CARD_W = 2400;
export const CARD_H = 1512; // ISO card ratio ~1.587

export type CardData = {
  model: string;
  cardName: string;
  memberId: string;
};

const DISPLAY = "Michroma";
const SANS = "Manrope";

export async function loadCardFonts() {
  if (typeof document === "undefined" || !document.fonts) return;
  await Promise.all([
    document.fonts.load(`400 80px "${DISPLAY}"`),
    document.fonts.load(`500 40px "${SANS}"`),
    document.fonts.load(`700 40px "${SANS}"`),
  ]).catch(() => undefined);
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Draw text with manual letter spacing (works in every browser). */
function spaced(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  spacing: number,
  align: "left" | "right" | "center" = "left",
) {
  const chars = [...text];
  const widths = chars.map((c) => ctx.measureText(c).width);
  const total = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1);
  let cx = align === "left" ? x : align === "right" ? x - total : x - total / 2;
  const prev = ctx.textAlign;
  ctx.textAlign = "left";
  chars.forEach((c, i) => {
    ctx.fillText(c, cx, y);
    cx += (widths[i] ?? 0) + spacing;
  });
  ctx.textAlign = prev;
  return total;
}

function metal(ctx: CanvasRenderingContext2D, y0: number, y1: number) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, "#fbfbfd");
  g.addColorStop(0.38, "#c9ccd3");
  g.addColorStop(0.52, "#868a93");
  g.addColorStop(0.7, "#e4e6ea");
  g.addColorStop(1, "#9a9ea7");
  return g;
}

function carbonPattern(ctx: CanvasRenderingContext2D) {
  const s = 28;
  const tile = document.createElement("canvas");
  tile.width = s;
  tile.height = s;
  const t = tile.getContext("2d")!;
  t.fillStyle = "#0b0b0d";
  t.fillRect(0, 0, s, s);
  const half = s / 2;
  const cells: [number, number, boolean][] = [
    [0, 0, true],
    [half, 0, false],
    [0, half, false],
    [half, half, true],
  ];
  cells.forEach(([x, y, vertical]) => {
    const g = vertical
      ? t.createLinearGradient(x, y, x + half, y)
      : t.createLinearGradient(x, y, x, y + half);
    g.addColorStop(0, "#08080a");
    g.addColorStop(0.5, "#1c1c21");
    g.addColorStop(1, "#08080a");
    t.fillStyle = g;
    t.fillRect(x + 1, y + 1, half - 2, half - 2);
  });
  return ctx.createPattern(tile, "repeat")!;
}

export function drawOwnerCard(canvas: HTMLCanvasElement, data: CardData) {
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext("2d")!;
  const W = CARD_W;
  const H = CARD_H;
  const R = 84;
  const P = 150; // inner padding

  ctx.clearRect(0, 0, W, H);
  ctx.save();
  roundRect(ctx, 0, 0, W, H, R);
  ctx.clip();

  // Base metallic black
  const base = ctx.createLinearGradient(0, 0, W, H);
  base.addColorStop(0, "#141417");
  base.addColorStop(0.45, "#07070a");
  base.addColorStop(1, "#111114");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);

  // Carbon weave on the right portion, fading out to the left
  ctx.save();
  ctx.globalAlpha = 0.85;
  ctx.fillStyle = carbonPattern(ctx);
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
  const fade = ctx.createLinearGradient(0, 0, W, 0);
  fade.addColorStop(0, "rgba(8,8,10,0.96)");
  fade.addColorStop(0.42, "rgba(8,8,10,0.82)");
  fade.addColorStop(0.75, "rgba(8,8,10,0.2)");
  fade.addColorStop(1, "rgba(8,8,10,0.35)");
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, W, H);

  // Red ambient lights
  const glow1 = ctx.createRadialGradient(W * 0.86, H * 0.1, 0, W * 0.86, H * 0.1, W * 0.55);
  glow1.addColorStop(0, "rgba(220,38,38,0.42)");
  glow1.addColorStop(0.5, "rgba(160,20,24,0.12)");
  glow1.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, W, H);
  const glow2 = ctx.createRadialGradient(W * 0.05, H * 1.05, 0, W * 0.05, H * 1.05, W * 0.4);
  glow2.addColorStop(0, "rgba(200,30,30,0.22)");
  glow2.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, W, H);

  // Speaker-driver emblem (concentric brushed rings) on the right
  const ex = W * 0.775;
  const ey = H * 0.5;
  const er = H * 0.3;
  for (let i = 0; i < 26; i++) {
    const r = er * (1 - i / 26);
    ctx.beginPath();
    ctx.arc(ex, ey, r, 0, Math.PI * 2);
    ctx.strokeStyle = i % 5 === 0 ? "rgba(220,224,232,0.16)" : "rgba(220,224,232,0.05)";
    ctx.lineWidth = i % 5 === 0 ? 3 : 2;
    ctx.stroke();
  }
  const cap = ctx.createRadialGradient(ex - er * 0.08, ey - er * 0.1, 0, ex, ey, er * 0.26);
  cap.addColorStop(0, "rgba(240,242,246,0.35)");
  cap.addColorStop(0.6, "rgba(120,124,132,0.15)");
  cap.addColorStop(1, "rgba(30,30,34,0.0)");
  ctx.fillStyle = cap;
  ctx.beginPath();
  ctx.arc(ex, ey, er * 0.26, 0, Math.PI * 2);
  ctx.fill();
  // red ring arc
  ctx.beginPath();
  ctx.arc(ex, ey, er * 1.06, -Math.PI * 0.62, Math.PI * 0.12);
  ctx.strokeStyle = "rgba(235,48,48,0.85)";
  ctx.lineWidth = 5;
  ctx.shadowColor = "rgba(235,48,48,0.9)";
  ctx.shadowBlur = 30;
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Holographic diagonal sheen
  const holo = ctx.createLinearGradient(W * 0.2, 0, W * 0.75, H);
  holo.addColorStop(0, "rgba(255,255,255,0)");
  holo.addColorStop(0.42, "rgba(255,80,80,0.05)");
  holo.addColorStop(0.5, "rgba(210,225,255,0.09)");
  holo.addColorStop(0.58, "rgba(255,60,60,0.05)");
  holo.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = holo;
  ctx.fillRect(0, 0, W, H);

  // Top reflection
  const refl = ctx.createLinearGradient(0, 0, 0, H * 0.45);
  refl.addColorStop(0, "rgba(255,255,255,0.07)");
  refl.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = refl;
  ctx.fillRect(0, 0, W, H * 0.45);

  // Tri-bar accent (tail-light motif)
  const bx = W - P - 6;
  for (let i = 0; i < 3; i++) {
    const x = bx - i * 34;
    const g = ctx.createLinearGradient(0, P - 10, 0, P + 120);
    g.addColorStop(0, "#ff4b4b");
    g.addColorStop(1, "#8f1015");
    ctx.fillStyle = g;
    ctx.shadowColor = "rgba(255,50,50,0.9)";
    ctx.shadowBlur = 26;
    roundRect(ctx, x - 14, P - 10, 14, 120, 7);
    ctx.fill();
  }
  ctx.shadowBlur = 0;

  ctx.textBaseline = "alphabetic";

  // Title
  ctx.font = `400 128px "${DISPLAY}"`;
  ctx.fillStyle = metal(ctx, P, P + 130);
  ctx.shadowColor = "rgba(0,0,0,0.6)";
  ctx.shadowBlur = 20;
  spaced(ctx, data.model.toUpperCase(), P, P + 110, 14);
  ctx.shadowBlur = 0;

  ctx.font = `400 40px "${DISPLAY}"`;
  ctx.fillStyle = "#ef3b3b";
  spaced(ctx, "OWNER EDITION", P + 4, P + 200, 22);

  // Divider
  const dv = ctx.createLinearGradient(P, 0, P + 980, 0);
  dv.addColorStop(0, "rgba(239,59,59,0.9)");
  dv.addColorStop(0.5, "rgba(200,204,212,0.4)");
  dv.addColorStop(1, "rgba(200,204,212,0)");
  ctx.fillStyle = dv;
  ctx.fillRect(P, P + 250, 980, 3);

  // Member block
  const labelFont = `700 30px "${SANS}"`;
  const my = H * 0.6;
  ctx.font = labelFont;
  ctx.fillStyle = "rgba(200,204,212,0.62)";
  spaced(ctx, "MEMBER", P, my, 12);
  ctx.font = `400 116px "${DISPLAY}"`;
  ctx.fillStyle = metal(ctx, my + 20, my + 140);
  spaced(ctx, data.cardName, P, my + 140, 6);

  const iy = my + 270;
  ctx.font = labelFont;
  ctx.fillStyle = "rgba(200,204,212,0.62)";
  spaced(ctx, "MEMBER ID", P, iy, 12);
  ctx.font = `400 62px "${DISPLAY}"`;
  ctx.fillStyle = "#f1f2f5";
  spaced(ctx, data.memberId, P, iy + 84, 10);

  // Bottom row
  const by = H - P + 40;
  ctx.font = `400 30px "${DISPLAY}"`;
  ctx.fillStyle = "rgba(220,224,232,0.82)";
  spaced(ctx, "YOUR SOUND. YOUR IDENTITY.", W - P, by - 64, 10, "right");

  ctx.font = `500 26px "${SANS}"`;
  ctx.fillStyle = "rgba(200,204,212,0.5)";
  spaced(
    ctx,
    "INDEPENDENT FAN-MADE DIGITAL COLLECTIBLE · NOT AN OFFICIAL OR MANUFACTURER-ISSUED CARD",
    W - P,
    by,
    3,
    "right",
  );

  ctx.restore();

  // Borders (outside clip so they stay crisp)
  const border = ctx.createLinearGradient(0, 0, W, H);
  border.addColorStop(0, "rgba(245,246,250,0.85)");
  border.addColorStop(0.3, "rgba(140,144,152,0.5)");
  border.addColorStop(0.55, "rgba(239,59,59,0.75)");
  border.addColorStop(0.8, "rgba(160,164,172,0.5)");
  border.addColorStop(1, "rgba(245,246,250,0.8)");
  ctx.strokeStyle = border;
  ctx.lineWidth = 5;
  roundRect(ctx, 2.5, 2.5, W - 5, H - 5, R - 2);
  ctx.stroke();
  ctx.strokeStyle = "rgba(220,224,232,0.14)";
  ctx.lineWidth = 2;
  roundRect(ctx, 34, 34, W - 68, H - 68, R - 30);
  ctx.stroke();
}

export function canvasToPng(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("PNG export failed"))), "image/png"),
  );
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

export async function deliverFile(blob: Blob, filename: string) {
  const file = new File([blob], filename, { type: blob.type });
  const touch = matchMedia("(pointer: coarse)").matches;
  if (touch && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: filename });
      return;
    } catch (e) {
      if ((e as DOMException).name === "AbortError") return;
    }
  }
  downloadBlob(blob, filename);
}
