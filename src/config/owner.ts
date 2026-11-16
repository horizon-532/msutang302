import productImage from "@/assets/mustang-302-headphones.jpg";

/**
 * OWNER CONFIGURATION — edit these values to personalise the experience.
 * Every screen and the downloadable card read from here.
 */
export const OWNER = {
  username: "inder01x",
  cardName: "inder01x",
  memberId: "M302-0001",
  model: "Mustang 302",
  /**
   * Product photo shown in the showcase. Replace the file at
   * src/assets/mustang-302-headphones.jpg (same name) with your own photo,
   * then set productImageIsIllustrative to false.
   */
  productImage,
  productImageIsIllustrative: true,
} as const;
