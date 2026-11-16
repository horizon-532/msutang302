import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { OWNER } from "@/config/owner";
import { playChime, playSweep, setMuted, startAmbience, unlockAudio } from "@/lib/audio";
import { Welcome } from "@/components/experience/Welcome";
import { Transition } from "@/components/experience/Transition";
import { Congratulations } from "@/components/experience/Congratulations";
import { Showcase } from "@/components/experience/Showcase";
import { Community } from "@/components/experience/Community";
import { OwnerCard } from "@/components/experience/OwnerCard";
import { Finale } from "@/components/experience/Finale";
import { SoundToggle } from "@/components/experience/SoundToggle";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${OWNER.model} — The Owner Experience · ${OWNER.username}` },
      {
        name: "description",
        content: "A cinematic, fan-made Mustang 302 owner experience. A new sound. A new experience.",
      },
      { property: "og:title", content: `${OWNER.model} — The Owner Experience` },
      {
        property: "og:description",
        content: "Welcome to the experience. A new sound. A new experience.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Experience,
});

type Stage = "welcome" | "transition" | "experience";

function Experience() {
  const [stage, setStage] = useState<Stage>("welcome");
  const [transitionPhase, setTransitionPhase] = useState<"in" | "out">("in");
  const [muted, setMutedState] = useState(false);
  const [runId, setRunId] = useState(0);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  // Lock page scroll while the welcome / transition screens are shown
  useEffect(() => {
    document.body.style.overflow = stage === "experience" ? "" : "hidden";
  }, [stage]);

  const begin = useCallback(async () => {
    clearTimers();
    await unlockAudio();
    if (!muted) setMuted(false);
    startAmbience();
    playSweep();
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setTransitionPhase("in");
    setStage("transition");
    timers.current.push(
      window.setTimeout(() => {
        playChime(523.25);
        setStage("experience");
        setTransitionPhase("out");
      }, 3000),
      window.setTimeout(() => setTransitionPhase("in"), 4200),
    );
  }, [muted]);

  const replay = useCallback(() => {
    clearTimers();
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setRunId((n) => n + 1);
    setStage("welcome");
  }, []);

  const toggleSound = useCallback(() => {
    setMutedState((m) => {
      const next = !m;
      setMuted(next);
      if (!next) void unlockAudio();
      return next;
    });
  }, []);

  const showTransition = stage === "transition" || (stage === "experience" && transitionPhase === "out");

  return (
    <main className="relative bg-background">
      <SoundToggle muted={muted} onToggle={toggleSound} />

      {stage === "welcome" && <Welcome onBegin={begin} leaving={false} />}
      {showTransition && <Transition phase={transitionPhase} />}

      {stage === "experience" && (
        <div key={runId}>
          <Congratulations />
          <Showcase />
          <Community />
          <OwnerCard resetKey={runId} />
          <Finale onReplay={replay} />
        </div>
      )}
    </main>
  );
}
