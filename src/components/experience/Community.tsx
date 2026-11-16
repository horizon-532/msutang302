import type { CSSProperties } from "react";
import { Particles } from "./Particles";
import { ScrollCue } from "./ScrollCue";
import { useInView } from "./useInView";

export function Community() {
  const { ref, visible } = useInView<HTMLElement>(0.35);
  return (
    <section id="community" ref={ref} data-visible={visible} className="section-screen stage-light vignette py-24">
      <div aria-hidden className="carbon-texture absolute inset-0 -z-10 opacity-40" />
      <Particles count={18} />
      <div className="reveal holo-border glass-panel mx-6 w-full max-w-5xl rounded-[2rem] px-6 py-16 text-center sm:px-16 lg:py-24">
        <p className="eyebrow reveal" style={{ "--d": "150ms" } as CSSProperties}>
          Welcome to the
        </p>
        <h2
          className="text-metal reveal mt-6 font-display text-[clamp(1.35rem,3.6vw,3.4rem)] leading-[1.2] tracking-[0.06em]"
          style={{ "--d": "300ms" } as CSSProperties}
        >
          MUSTANG OWNER
          <br />
          COMMUNITY
        </h2>
        <div className="red-line reveal mx-auto mt-8 w-48" style={{ "--d": "450ms" } as CSSProperties} />
        <p
          className="reveal mt-8 font-display text-[clamp(0.75rem,1.3vw,1.1rem)] tracking-[0.32em] text-foreground"
          style={{ "--d": "600ms" } as CSSProperties}
        >
          WHERE SOUND MEETS PASSION.
        </p>
        <p
          className="reveal mx-auto mt-6 max-w-2xl text-[0.7rem] leading-loose tracking-[0.22em] text-muted-foreground sm:text-xs"
          style={{ "--d": "750ms" } as CSSProperties}
        >
          A PERSONAL EXPERIENCE CREATED FOR THE LOVE OF SOUND, STYLE AND THE MUSTANG SPIRIT.
        </p>
      </div>
      <ScrollCue target="owner-card" label="Your owner card" />
    </section>
  );
}
