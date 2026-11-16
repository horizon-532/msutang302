import type { CSSProperties } from "react";

/** Lightweight CSS particles. Positions are deterministic (SSR-safe). */
export function Particles({ count = 26, className = "" }: { count?: number; className?: string }) {
  const items = Array.from({ length: count }, (_, i) => {
    // Integer hash: identical on server and client (no floating-point drift).
    const r = (n: number) => {
      let h = Math.imul(i + 1, 2654435761) ^ Math.imul(n + 7, 40503);
      h = Math.imul(h ^ (h >>> 15), 2246822519);
      h ^= h >>> 13;
      return (h >>> 0) / 4294967296;
    };
    const size = `${(1 + r(1) * 2.2).toFixed(1)}px`;
    const f = (n: number) => n.toFixed(2);
    return {
      key: i,
      tone: i % 4 === 0 ? "silver" : "red",
      style: {
        left: `${f(r(2) * 100)}%`,
        width: size,
        height: size,
        "--t": `${f(12 + r(3) * 14)}s`,
        "--delay": `${f(-r(4) * 20)}s`,
        "--dx": `${f((r(5) - 0.5) * 80)}px`,
        "--o": f(0.25 + r(6) * 0.55),
      } as CSSProperties,
    };
  });
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}>
      {items.map((p) => (
        <span key={p.key} className="particle" data-tone={p.tone} style={p.style} />
      ))}
    </div>
  );
}
