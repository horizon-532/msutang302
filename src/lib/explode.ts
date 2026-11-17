/**
 * Scroll choreography for the Torq exploded view.
 * Progress `p` (0→1) through the section maps to an explode amount (0 = assembled, 1 = fully apart):
 * assembled → comes apart → holds apart → snaps back together → stays assembled.
 */
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

export const EXPLODE_START = 0.08;
export const EXPLODE_FULL = 0.38;
export const ASSEMBLE_START = 0.62;
export const ASSEMBLE_END = 0.9;

export function explodeAmount(progress: number): number {
  const p = clamp(progress);
  if (p <= 0.5) return smooth(seg(p, EXPLODE_START, EXPLODE_FULL));
  return 1 - smooth(seg(p, ASSEMBLE_START, ASSEMBLE_END));
}

export type ExplodePhase = "intro" | "apart" | "together";

export function explodePhase(progress: number): ExplodePhase {
  const e = explodeAmount(progress);
  if (e > 0.85) return "apart";
  return progress > 0.5 ? "together" : "intro";
}
