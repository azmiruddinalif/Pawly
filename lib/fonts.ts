import { Montserrat, Plus_Jakarta_Sans, Poppins } from "next/font/google";

/** Headlines: Montserrat. */
export const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });

/** Body text: Poppins. */
export const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

/** App screens inside the iPhone. */
export const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const fontVars = [montserrat, poppins, jakarta].map((f) => f.variable).join(" ");
