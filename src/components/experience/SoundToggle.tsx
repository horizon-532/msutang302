import { Volume2, VolumeX } from "lucide-react";

export function SoundToggle({ muted, onToggle }: { muted: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={!muted}
      aria-label={muted ? "Turn sound on" : "Mute sound"}
      className="glass-panel fixed right-4 top-4 z-50 flex h-11 cursor-pointer items-center gap-2.5 rounded-full px-4 text-silver transition-colors hover:text-foreground sm:right-6 sm:top-6"
    >
      {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4 text-racing-glow" />}
      <span className="font-display text-[0.55rem] tracking-[0.35em]">{muted ? "SOUND OFF" : "SOUND ON"}</span>
      {!muted && (
        <span aria-hidden className="flex h-3 items-end gap-[2px]">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-[2px] animate-breathe rounded-full bg-racing-glow"
              style={{ height: `${6 + i * 3}px`, animationDelay: `${i * 0.4}s`, animationDuration: "1.6s" }}
            />
          ))}
        </span>
      )}
    </button>
  );
}
