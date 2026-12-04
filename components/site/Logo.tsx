import Image from "next/image";

/** Artwork is 4277 × 920 (app icon + "pawly." wordmark). */
const RATIO = 4277 / 920;

/**
 * The Pawly logo from public/brand. `on` is the background it sits on:
 * "dark" uses the cream wordmark, "light" the pine one.
 */
export default function Logo({ on = "dark", height = 32, className = "" }: { on?: "dark" | "light"; height?: number; className?: string }) {
  return (
    <Image
      className={`logo ${className}`}
      src={on === "dark" ? "/brand/pawly-logo-dark.svg" : "/brand/pawly-logo.svg"}
      alt="Pawly"
      width={Math.round(height * RATIO)}
      height={height}
      unoptimized
      preload={on === "dark"}
    />
  );
}
