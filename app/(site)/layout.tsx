import type { ReactNode } from "react";
import SiteChrome from "@/components/site/SiteChrome";
import "./site.css";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteChrome>{children}</SiteChrome>;
}
