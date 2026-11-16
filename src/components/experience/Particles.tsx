import type { CSSProperties } from "react";

/** Lightweight CSS particles. Positions are deterministic (SSR-safe). */
export function Particles({ count = 26, className = "" }: { count?: number; className?: string }) {
  const items = Array.from({ length: count }, (_, i) => {
    const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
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
