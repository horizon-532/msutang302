import { useRef, type PointerEvent } from "react";
import { OWNER } from "@/config/owner";
import { Particles } from "./Particles";
import { ScrollCue } from "./ScrollCue";
import { useInView } from "./useInView";

export function Showcase() {
  const { ref, visible } = useInView<HTMLElement>(0.25);
  const tiltRef = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !tiltRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tiltRef.current.style.transform = `perspective(1200px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
  };
  const onLeave = () => {
    if (tiltRef.current) tiltRef.current.style.transform = "";
  };

  return (
    <section
      id="showcase"
      ref={ref}
      data-visible={visible}
      className="section-screen vignette bg-void py-20 lg:py-0"
    >
      <Particles count={14} />
      <div className="mx-auto grid w-full max-w-[1400px] items-center gap-6 px-6 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-4 lg:px-16">
        <div className="relative z-10 text-center lg:text-left">
          <p className="eyebrow reveal">Owner Edition</p>
          <h2
            className="text-metal reveal mt-5 font-display text-[clamp(1.9rem,4.2vw,4.25rem)] leading-[1.08] tracking-[0.06em]"
            style={{ "--d": "120ms" } as React.CSSProperties}
          >
            MEET YOUR
            <br />
            MUSTANG 302
          </h2>
          <div
            className="red-line reveal mx-auto mt-7 w-40 lg:mx-0"
            style={{ "--d": "240ms" } as React.CSSProperties}
          />
          <p
            className="reveal mx-auto mt-7 max-w-sm text-sm leading-relaxed text-muted-foreground lg:mx-0 lg:text-base"
            style={{ "--d": "360ms" } as React.CSSProperties}
          >
            Sculpted in black and silver. Finished with a racing-red soul. Made to be heard — and
            to be noticed.
          </p>
        </div>

        <div
          className="reveal relative flex items-center justify-center"
          style={{ "--d": "200ms" } as React.CSSProperties}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
        >
          <div
            aria-hidden
            className="animate-breathe absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-racing/30 blur-[90px]"
          />
          <div ref={tiltRef} className="relative transition-transform duration-500 ease-out">
            <div className="animate-float">
              <img
                src={OWNER.productImage}
                alt={`${OWNER.model} headphones`}
                width={1600}
                height={1200}
                loading="lazy"
                className="relative max-h-[min(78svh,760px)] w-full object-contain [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_55%,transparent_100%)]"
              />
            </div>
          </div>
          <div aria-hidden className="absolute bottom-[6%] left-1/2 h-6 w-1/2 -translate-x-1/2 rounded-full bg-racing/30 blur-2xl" />
          {OWNER.productImageIsIllustrative && (
            <p className="absolute bottom-0 right-2 text-[0.6rem] tracking-[0.2em] text-muted-foreground/60">
              ILLUSTRATIVE VISUAL
            </p>
          )}
        </div>
      </div>
      <ScrollCue target="community" label="Continue" />
    </section>
  );
}
