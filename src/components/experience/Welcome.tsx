import { Button } from "@/components/ui/button";
import { Particles } from "./Particles";

export function Welcome({ onBegin, leaving }: { onBegin: () => void; leaving: boolean }) {
  return (
    <section
      className={`section-screen stage-light vignette fixed inset-0 z-40 transition-opacity duration-700 ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div aria-hidden className="carbon-texture absolute inset-0 -z-10 opacity-60" />
      <div
        aria-hidden
        className="animate-breathe absolute left-1/2 top-1/2 -z-10 h-[60vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-racing/20 blur-[120px]"
      />
      <Particles count={22} />

      <div className="flex flex-col items-center px-6 text-center">
        <p className="eyebrow animate-fade-up" style={{ animationDelay: "0.1s" }}>
          Welcome to the experience
        </p>
        <h1
          className="text-metal animate-fade-up mt-6 font-display text-[clamp(2.6rem,10vw,8.5rem)] leading-none tracking-[0.18em] sm:mt-8"
          style={{ animationDelay: "0.3s" }}
        >
          MUSTANG
        </h1>
        <div className="red-line animate-fade-in mt-6 w-[min(520px,70vw)] sm:mt-8" style={{ animationDelay: "0.8s" }} />
        <p className="tagline animate-fade-up mt-6 sm:mt-8" style={{ animationDelay: "0.9s" }}>
          A new sound. A new experience.
        </p>
        <div className="animate-fade-up mt-12 sm:mt-16" style={{ animationDelay: "1.2s" }}>
          <Button variant="cinematic" size="xl" onClick={onBegin}>
            TOUCH TO BEGIN
          </Button>
        </div>
      </div>

      <p className="absolute bottom-5 left-0 right-0 px-6 text-center text-[0.65rem] tracking-wider text-muted-foreground/70">
        An independent, fan-made owner experience · Best with sound
      </p>
    </section>
  );
}
