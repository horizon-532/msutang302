import { playTick } from "@/lib/audio";

export function ScrollCue({ target, label = "Continue" }: { target: string; label?: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        playTick();
        document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
      }}
      className="group absolute bottom-6 left-1/2 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-3 sm:bottom-8"
      aria-label={label}
    >
      <span className="font-display text-[0.55rem] tracking-[0.45em] text-silver-dim transition-colors group-hover:text-silver">
        {label.toUpperCase()}
      </span>
      <span className="relative h-10 w-px overflow-hidden bg-border">
        <span className="animate-scroll-cue absolute inset-x-0 top-0 h-1/2 bg-racing-glow" />
      </span>
    </button>
  );
}
