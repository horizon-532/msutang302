import type { CSSProperties } from "react";
import { RotateCcw } from "lucide-react";
import tailLight from "@/assets/tail-light.jpg";
import { Button } from "@/components/ui/button";
import { useInView } from "./useInView";
import { Particles } from "./Particles";

export function Finale({ onReplay }: { onReplay: () => void }) {
  const { ref, visible } = useInView<HTMLElement>(0.4);
  return (
    <section id="finale" ref={ref} data-visible={visible} className="section-screen bg-void">
      <img
        src={tailLight}
        alt=""
        aria-hidden
        width={1920}
        height={1088}
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-void via-void/70 to-void" />
      <Particles count={18} />
      <div className="flex flex-col items-center px-6 text-center">
        <p className="reveal font-display text-[clamp(0.85rem,1.8vw,1.5rem)] leading-relaxed tracking-[0.18em] text-silver">
          YOU DIDN'T JUST DISCOVER A NEW SOUND.
        </p>
        <h2
          className="text-metal reveal mt-6 max-w-5xl font-display text-[clamp(1.5rem,4vw,3.75rem)] leading-[1.2] tracking-[0.06em]"
          style={{ "--d": "500ms" } as CSSProperties}
        >
          YOU DISCOVERED THE MUSTANG EXPERIENCE.
        </h2>
        <div className="red-line reveal mt-10 w-56" style={{ "--d": "900ms" } as CSSProperties} />
        <p className="tagline reveal mt-8" style={{ "--d": "1100ms" } as CSSProperties}>
          Your sound. Your identity.
        </p>
        <div className="reveal mt-12" style={{ "--d": "1400ms" } as CSSProperties}>
          <Button variant="cinematic" size="xl" onClick={onReplay}>
            <RotateCcw />
            REPLAY EXPERIENCE
          </Button>
        </div>
      </div>
      <p className="absolute bottom-5 left-0 right-0 mx-auto max-w-3xl px-6 text-center text-[0.6rem] leading-relaxed tracking-wider text-muted-foreground/60">
        An independent, fan-made personal experience. Not affiliated with, endorsed by or issued by
        Ford Motor Company or any headphone manufacturer.
      </p>
    </section>
  );
}
