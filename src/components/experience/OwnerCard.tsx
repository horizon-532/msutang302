import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OWNER } from "@/config/owner";
import { playChime, playSweep, playTick } from "@/lib/audio";
import {
  canvasToPng,
  deliverFile,
  drawOwnerCard,
  loadCardFonts,
} from "@/lib/owner-card";
import { Particles } from "./Particles";
import { ScrollCue } from "./ScrollCue";
import { useInView } from "./useInView";

const CARD_SIZE = "w-[min(920px,92vw,calc((100svh-260px)*1.587))] min-w-[min(300px,92vw)]";

export function OwnerCard({ resetKey }: { resetKey: number }) {
  const { ref, visible } = useInView<HTMLElement>(0.3);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setRevealed(false);
    setSaved(false);
  }, [resetKey]);

  useEffect(() => {
    let alive = true;
    loadCardFonts().then(() => {
      if (!alive || !canvasRef.current) return;
      drawOwnerCard(canvasRef.current, {
        model: OWNER.model,
        cardName: OWNER.cardName,
        memberId: OWNER.memberId,
      });
      setReady(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  const reveal = () => {
    playSweep();
    setTimeout(() => playChime(659.25), 700);
    setRevealed(true);
  };

  const download = async () => {
    if (!canvasRef.current) return;
    playTick();
    setSaving(true);
    try {
      const blob = await canvasToPng(canvasRef.current);
      await deliverFile(blob, `mustang-302-owner-card-${OWNER.cardName}.png`);
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !tiltRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tiltRef.current.style.transform = `perspective(1600px) rotateY(${x * 8}deg) rotateX(${-y * 7}deg)`;
    tiltRef.current.style.setProperty("--sx", `${(x + 0.5) * 100}%`);
    tiltRef.current.style.setProperty("--sy", `${(y + 0.5) * 100}%`);
  };
  const onLeave = () => {
    if (tiltRef.current) tiltRef.current.style.transform = "";
  };

  return (
    <section id="owner-card" ref={ref} data-visible={visible} className="section-screen vignette bg-void py-20">
      <Particles count={20} />
      <div
        aria-hidden
        className="animate-breathe absolute left-1/2 top-1/2 -z-10 h-[50vmin] w-[100vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-racing/15 blur-[120px]"
      />
      <div className="flex w-full flex-col items-center px-4 text-center">
        <p className="eyebrow reveal">Exclusive digital owner card</p>
        <h2
          className="text-metal reveal mt-4 font-display text-[clamp(1.1rem,2.2vw,1.9rem)] tracking-[0.14em]"
          style={{ "--d": "120ms" } as CSSProperties}
        >
          YOUR SOUND. YOUR IDENTITY.
        </h2>

        <div className={`relative mt-8 ${CARD_SIZE}`}>
          {/* Sealed state */}
          <div
            className={`holo-border carbon-texture absolute inset-0 flex flex-col items-center justify-center gap-6 rounded-[clamp(12px,3.5%,28px)] bg-card shadow-[var(--shadow-cinematic)] transition-all duration-700 ${
              revealed ? "pointer-events-none scale-95 opacity-0" : "opacity-100"
            }`}
          >
            <div className="flex gap-1.5" aria-hidden>
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-8 w-1.5 rounded-full bg-racing shadow-[var(--shadow-red)]" />
              ))}
            </div>
            <p className="tagline">Owner Edition · Sealed</p>
            <Button variant="cinematic" size="xl" onClick={reveal} disabled={!ready}>
              {ready ? "REVEAL MY CARD" : <Loader2 className="animate-spin" />}
            </Button>
          </div>

          {/* Revealed card (the exact canvas that is exported) */}
          <div
            className={revealed ? "animate-card-reveal" : "invisible opacity-0"}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
          >
            <div
              ref={tiltRef}
              className="relative overflow-hidden rounded-[3.5%/5.6%] shadow-[0_50px_120px_-30px_oklch(0_0_0/0.95),var(--shadow-red)] transition-transform duration-300 ease-out"
            >
              <canvas
                ref={canvasRef}
                role="img"
                aria-label={`${OWNER.model} owner edition card. Member ${OWNER.cardName}, member ID ${OWNER.memberId}.`}
                className="block aspect-[2400/1512] w-full"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_var(--sx,30%)_var(--sy,20%),oklch(1_0_0/0.12),transparent_45%)] mix-blend-screen"
              />
              {revealed && (
                <div
                  aria-hidden
                  className="animate-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-foreground/25 to-transparent"
                  style={{ animationDelay: "0.9s" }}
                />
              )}
            </div>
          </div>
          {!revealed && <div className="aspect-[2400/1512] w-full" aria-hidden />}
        </div>

        <div
          className={`mt-8 flex flex-col items-center gap-3 transition-all duration-700 ${
            revealed ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
          }`}
          style={{ transitionDelay: revealed ? "1.2s" : "0s" }}
        >
          <Button variant="metal" size="xl" onClick={download} disabled={saving || !revealed} tabIndex={revealed ? 0 : -1}>
            {saving ? <Loader2 className="animate-spin" /> : <Download />}
            DOWNLOAD CARD
          </Button>
          <p className="h-4 text-[0.65rem] tracking-[0.2em] text-muted-foreground">
            {saved ? "SAVED · HIGH-RESOLUTION PNG" : "HIGH-RESOLUTION PNG · 2400 × 1512"}
          </p>
        </div>
      </div>
      {revealed && <ScrollCue target="finale" label="Continue" />}
    </section>
  );
}
