import type { MetadataRoute } from "next";
import en from "@/lib/copy";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pawly: Pet care for every kind of pet",
    short_name: "Pawly",
    description: en.meta.description,
    start_url: "/",
    display: "standalone",
    background_color: "#e8ece4",
    theme_color: "#10261f",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/brand/png/pawly-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/png/pawly-icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/favicon.ico", sizes: "16x16 32x32", type: "image/x-icon" },
    ],
  };
}
