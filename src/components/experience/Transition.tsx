import tailLight from "@/assets/tail-light.jpg";

/** Cinematic red light sweep → Mustang-inspired visual, shown once after TOUCH TO BEGIN. */
export function Transition({ phase }: { phase: "in" | "out" }) {
  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[45] overflow-hidden bg-void transition-opacity duration-1000 ${
        phase === "out" ? "opacity-0" : "opacity-100"
      }`}
    >
      <img
        src={tailLight}
        alt=""
        width={1920}
        height={1088}
        className="animate-slow-zoom absolute inset-0 h-full w-full object-cover"
        style={{ animationDelay: "0.5s" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-void/70" />
      <div className="absolute inset-x-0 top-0 h-[9vh] bg-void" />
      <div className="absolute inset-x-0 bottom-0 h-[9vh] bg-void" />
      <div className="animate-sweep absolute inset-y-0 -left-1/4 w-[60%] bg-gradient-to-r from-transparent via-racing-glow/60 to-transparent blur-2xl" />
      <div className="animate-sweep absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-racing-glow to-transparent" />
      <p
        className="tagline animate-fade-up absolute bottom-[14vh] left-0 right-0 text-center text-silver"
        style={{ animationDelay: "1.2s" }}
      >
        Mustang 302
      </p>
    </div>
  );
}
