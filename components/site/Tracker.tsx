"use client";

import { useEffect } from "react";

/**
 * Counts clicks on download calls to action. Any element with `data-track="<id>"`
 * is counted, and so is any link to the #get download section ("get-app").
 */
export default function Tracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-track], a[href$="#get"]');
      if (!el) return;
      const id = el.dataset.track ?? "get-app";
      const body = JSON.stringify({ id, path: window.location.pathname });
      try {
        const sent = navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" }));
        if (!sent) void fetch("/api/track", { method: "POST", body, keepalive: true, headers: { "content-type": "application/json" } });
      } catch {
        /* tracking must never break the page */
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
