import { Bricolage_Grotesque, DM_Mono, Instrument_Sans, Noto_Sans_Bengali, Plus_Jakarta_Sans } from "next/font/google";

/** Headlines and display numbers. */
export const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"] });

/** Body text, site and app screens. */
export const sans = Instrument_Sans({ variable: "--font-sans", subsets: ["latin"] });

/** Small labels, eyebrows and data. */
export const mono = DM_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"] });

/** Bengali script and the taka sign (৳), which the Latin fonts don't include. */
export const bengali = Noto_Sans_Bengali({ variable: "--font-bengali", subsets: ["bengali"] });

/** Pawly Vet app screens. */
export const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const fontVars = [display, sans, mono, bengali, jakarta].map((f) => f.variable).join(" ");
