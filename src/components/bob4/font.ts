import { Noto_Sans_Egyptian_Hieroglyphs } from "next/font/google";

/** Misr iyerogliflari shrifti — faqat 4-bob sahifasida yuklanadi. */
export const hieroFont = Noto_Sans_Egyptian_Hieroglyphs({
  weight: "400",
  subsets: ["egyptian-hieroglyphs"],
  variable: "--font-noto-hiero",
});
