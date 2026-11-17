import { useEffect, useRef, useState, type CSSProperties } from "react";
import { OWNER } from "@/config/owner";
import { explodeAmount, explodePhase, type ExplodePhase } from "@/lib/explode";
import { playTick } from "@/lib/audio";
import { Particles } from "./Particles";
import { ScrollCue } from "./ScrollCue";

/** x / y = centre (% of stage), w = width (% of stage width), r = rotation (deg), s = scale, o = opacity */
type Pose = { x: number; y: number; w: number; r?: number; s?: number; o?: number };
type Layout = { a: Pose; b: Pose };
type Part = {
  id: string;
  src: string;
  label: string;
  /** Compact label for phone screens */
  short: string;
  sub: string;
  z: number;
  clip?: string;
  flip?: boolean;
  labelAt: "top" | "bottom";
  land: Layout;
  port: Layout;
};

const P = OWNER.productParts;
// Seam between lid and base on the case render (traced along the shell split line).
const LID_CLIP = "polygon(0 0, 100% 0, 100% 45.5%, 52% 61.5%, 0 59.5%)";
const BASE_CLIP = "polygon(0 59.5%, 52% 61.5%, 100% 45.5%, 100% 100%, 0 100%)";

const PARTS: Part[] = [
  {
    id: "lid",
    src: P.case,
    label: "Racing-Stripe Lid",
    short: "Lid",
    sub: "Twin stripes · matte black",
    z: 3,
    clip: LID_CLIP,
    labelAt: "top",
    land: { a: { x: 50, y: 42, w: 50 }, b: { x: 50, y: 27, w: 50, r: -3 } },
    port: { a: { x: 50, y: 34, w: 86 }, b: { x: 50, y: 19, w: 84, r: -3 } },
  },
  {
    id: "base",
    src: P.case,
    label: "302 Charging Case",
    short: "302 Case",
    sub: "Tail-light LED · USB-C",
    z: 2,
    clip: BASE_CLIP,
    labelAt: "bottom",
    land: { a: { x: 50, y: 42, w: 50 }, b: { x: 50, y: 50, w: 50, r: 2 } },
    port: { a: { x: 50, y: 34, w: 86 }, b: { x: 50, y: 38, w: 84, r: 2 } },
  },
  {
    id: "bud-l",
    src: P.earbud,
    label: "Left Earbud",
    short: "Left Bud",
    sub: "Mode-sync diamond LED",
    z: 5,
    flip: true,
    labelAt: "bottom",
    land: { a: { x: 34, y: 72, w: 17, r: -6 }, b: { x: 13, y: 62, w: 15, r: -22 } },
    port: { a: { x: 30, y: 56, w: 32, r: -6 }, b: { x: 22, y: 62, w: 28, r: -14 } },
  },
  {
    id: "bud-r",
    src: P.earbud,
    label: "Right Earbud",
    short: "Right Bud",
    sub: "Touch controls · IPX5",
    z: 5,
    labelAt: "bottom",
    land: { a: { x: 66, y: 72, w: 17, r: 6 }, b: { x: 87, y: 62, w: 15, r: 22 } },
    port: { a: { x: 70, y: 56, w: 32, r: 6 }, b: { x: 78, y: 62, w: 28, r: 14 } },
  },
  {
    id: "eartip",
    src: P.eartip,
    label: "Silicone Ear Tip",
    short: "Ear Tip",
    sub: "Sealed fit",
    z: 4,
    labelAt: "bottom",
    land: { a: { x: 30, y: 72, w: 8, s: 0.3, o: 0 }, b: { x: 15, y: 27, w: 8, r: -10 } },
    port: { a: { x: 26, y: 56, w: 14, s: 0.3, o: 0 }, b: { x: 12, y: 85, w: 14 } },
  },
  {
    id: "driver",
    src: P.driver,
    label: "13mm Driver",
    short: "Driver",
    sub: "Bass-boosted",
    z: 4,
    labelAt: "bottom",
    land: { a: { x: 34, y: 72, w: 10, s: 0.3, o: 0 }, b: { x: 31, y: 80, w: 10, r: -6 } },
    port: { a: { x: 30, y: 56, w: 16, s: 0.3, o: 0 }, b: { x: 37, y: 86, w: 16 } },
  },
  {
    id: "pcb",
    src: P.pcb,
    label: "BT 5.4 Chip",
    short: "BT Chip",
    sub: "Quad-mic ENC",
    z: 4,
    labelAt: "bottom",
    land: { a: { x: 66, y: 72, w: 12, s: 0.3, o: 0 }, b: { x: 85, y: 27, w: 12, r: 8 } },
    port: { a: { x: 70, y: 56, w: 18, s: 0.3, o: 0 }, b: { x: 63, y: 85, w: 18 } },
  },
  {
    id: "battery",
    src: P.battery,
    label: "Battery Cell",
    short: "Battery",
    sub: "50H with case",
    z: 4,
    labelAt: "bottom",
    land: { a: { x: 66, y: 74, w: 9, s: 0.3, o: 0 }, b: { x: 69, y: 80, w: 9, r: 6 } },
    port: { a: { x: 70, y: 58, w: 14, s: 0.3, o: 0 }, b: { x: 88, y: 86, w: 14 } },
  },
];

/** Inline CSS variables; the stage's `--e` (0 → 1) interpolates every part between pose a and b. */
function poseVars({ a, b }: Layout): CSSProperties {
  return {
    "--ax": a.x, "--ay": a.y, "--aw": a.w, "--ar": a.r ?? 0, "--as": a.s ?? 1, "--ao": a.o ?? 1,
    "--bx": b.x, "--by": b.y, "--bw": b.w, "--br": b.r ?? 0, "--bs": b.s ?? 1, "--bo": b.o ?? 1,
  } as CSSProperties;
}

const CAPTIONS: Record<ExplodePhase, { eyebrow: string; text: string }> = {
  intro: { eyebrow: "Scroll to take it apart", text: "Built like the car that inspired it." },
  apart: { eyebrow: "Every part. Exposed.", text: "Driver, chip, cell, shell — engineered for sound." },
  together: { eyebrow: "Back together", text: "Precision, reassembled. Ready to roar." },
};

export function Showcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<ExplodePhase>("intro");
  const [portrait, setPortrait] = useState(false);
  const lastPhase = useRef<ExplodePhase>("intro");

  useEffect(() => {
    const mq = window.matchMedia("(max-aspect-ratio: 1/1)");
    const sync = () => setPortrait(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const section = sectionRef.current;
      const stage = stageRef.current;
      if (!section || !stage) return;
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      stage.style.setProperty("--e", explodeAmount(p).toFixed(4));
      section.style.setProperty("--p", p.toFixed(4));
      const next = explodePhase(p);
      if (next !== lastPhase.current) {
        if (next === "apart" || lastPhase.current === "apart") playTick();
        lastPhase.current = next;
        setPhase(next);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const caption = CAPTIONS[phase];

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="relative h-[420svh] bg-void"
      aria-label={`${OWNER.productName} — scroll to take it apart and put it back together`}
    >
      <div className="vignette sticky top-0 flex h-svh flex-col items-center overflow-hidden pt-16 sm:pt-12">
        <Particles count={14} />

        <div className="relative z-10 px-6 text-center">
          <p className="eyebrow">Owner Edition</p>
          <h2 className="text-metal mt-3 font-display text-[clamp(1.25rem,3vw,2.6rem)] leading-[1.1] tracking-[0.06em]">
            MEET YOUR {OWNER.productName.toUpperCase()}
          </h2>
          <div className="red-line mx-auto mt-4 w-32" />
          <div className="relative mt-4 h-12">
            {(Object.keys(CAPTIONS) as ExplodePhase[]).map((k) => (
              <div
                key={k}
                className="absolute inset-x-0 top-0 transition-all duration-700"
                style={{
                  opacity: k === phase ? 1 : 0,
                  transform: k === phase ? "none" : "translateY(8px)",
                  filter: k === phase ? "none" : "blur(4px)",
                }}
                aria-hidden={k !== phase}
              >
                <p className="font-display text-[0.6rem] tracking-[0.4em] text-racing-glow">
                  {CAPTIONS[k].eyebrow.toUpperCase()}
                </p>
                <p className="mt-2 text-xs text-muted-foreground sm:text-sm">{CAPTIONS[k].text}</p>
              </div>
            ))}
            <span className="sr-only" aria-live="polite">
              {caption.eyebrow}
            </span>
          </div>
        </div>

        <div className="relative flex w-full flex-1 items-center justify-center">
          <div
            ref={stageRef}
            className="torq-stage relative"
            data-layout={portrait ? "port" : "land"}
            style={{ "--e": 0 } as CSSProperties}
          >
            <div aria-hidden className="torq-core-glow" />
            {PARTS.map((part) => (
              <figure
                key={part.id}
                className="torq-part"
                style={{ ...poseVars(portrait ? part.port : part.land), zIndex: part.z }}
              >
                <div className="torq-spin">
                <img
                  src={part.src}
                  alt={part.label}
                  draggable={false}
                  loading="lazy"
                  className="block h-auto w-full select-none drop-shadow-[0_18px_30px_oklch(0_0_0/0.7)]"
                  style={{ clipPath: part.clip, transform: part.flip ? "scaleX(-1)" : undefined }}
                />
                </div>
                <figcaption className="torq-label" data-at={part.labelAt}>
                  <span className="torq-label-line" />
                  <span className="block font-display text-[0.5rem] tracking-[0.22em] text-silver sm:hidden">
                    {part.short.toUpperCase()}
                  </span>
                  <span className="hidden font-display text-[0.6rem] tracking-[0.25em] text-silver sm:block">
                    {part.label.toUpperCase()}
                  </span>
                  <span className="mt-0.5 hidden text-[0.55rem] sm:block text-muted-foreground sm:text-[0.7rem]">
                    {part.sub}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div aria-hidden className="absolute right-4 top-1/2 h-40 w-px -translate-y-1/2 bg-border sm:right-8">
          <div className="torq-progress absolute inset-x-0 top-0 bg-racing-glow" />
        </div>

        {OWNER.productImageIsIllustrative && (
          <p className="absolute left-4 top-4 text-[0.55rem] sm:bottom-3 sm:top-auto tracking-[0.2em] text-muted-foreground/60">
            ILLUSTRATIVE RENDER
          </p>
        )}

        <div
          className="transition-opacity duration-700"
          style={{ opacity: phase === "together" ? 1 : 0, pointerEvents: phase === "together" ? "auto" : "none" }}
        >
          <ScrollCue target="community" label="Continue" />
        </div>
      </div>
    </section>
  );
}
