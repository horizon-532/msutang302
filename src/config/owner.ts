import torqCase from "@/assets/torq/case.webp";
import torqEarbud from "@/assets/torq/earbud.webp";
import torqDriver from "@/assets/torq/driver.webp";
import torqPcb from "@/assets/torq/pcb.webp";
import torqBattery from "@/assets/torq/battery.webp";
import torqEartip from "@/assets/torq/eartip.webp";

/**
 * OWNER CONFIGURATION — edit these values to personalise the experience.
 * Every screen and the downloadable card read from here.
 */
export const OWNER = {
  username: "inder01x",
  cardName: "inder01x",
  memberId: "M302-0001",
  model: "Mustang 302",
  /** Full product name shown in the scroll showcase. */
  productName: "Mustang 302 Torq",
  /**
   * Product renders used by the scroll-driven exploded view
   * (black 302 charging case + earbuds and their inner parts).
   */
  productParts: {
    case: torqCase,
    earbud: torqEarbud,
    driver: torqDriver,
    pcb: torqPcb,
    battery: torqBattery,
    eartip: torqEartip,
  },
  productImageIsIllustrative: true,
} as const;
