import type { MetadataRoute } from "next";
import en from "@/lib/i18n/en";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pawly: Pet care for every kind of pet",
    short_name: "Pawly",
    description: en.meta.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0f766e",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
    ],
  };
}
