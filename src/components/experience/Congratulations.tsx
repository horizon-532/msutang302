import { Particles } from "./Particles";
import { ScrollCue } from "./ScrollCue";

export function Congratulations() {
  return (
    <section id="congratulations" className="section-screen stage-light vignette">
      <Particles count={34} />
      <div
        aria-hidden
        className="animate-breathe absolute left-1/2 top-[48%] -z-10 h-[40vmin] w-[110vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-racing/25 blur-[110px]"
      />
      <div className="flex flex-col items-center px-6 text-center">
        <div className="red-line animate-fade-in w-24" style={{ animationDelay: "0.2s" }} />
        <h2
          className="text-metal animate-fade-up mt-8 font-display text-[clamp(1.5rem,5vw,5.4rem)] leading-[1.05] tracking-[0.05em]"
          style={{ animationDelay: "0.35s" }}
        >
          CONGRATULATIONS!
        </h2>
        <p
          className="animate-fade-up mt-8 font-display text-[clamp(0.8rem,1.5vw,1.25rem)] tracking-[0.28em] text-foreground"
          style={{ animationDelay: "0.9s" }}
        >
          WELCOME TO YOUR MUSTANG EXPERIENCE.
        </p>
        <p className="tagline animate-fade-up mt-6" style={{ animationDelay: "1.4s" }}>
          A new chapter in sound and style begins here.
        </p>
      </div>
      <ScrollCue target="showcase" label="Meet your Mustang 302 Torq" />
    </section>
  );
}
