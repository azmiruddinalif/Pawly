"use client";

import { useCallback, useState, type MouseEvent } from "react";
import { isScreen, type ScreenName } from "@/components/screens";

export type NavDir = "fwd" | "back" | "fade";
type Nav = { stack: ScreenName[]; dir: NavDir; n: number };

/** Screen stack for the clickable app demos: tap, go back, jump or restart. */
export function useAppNav(first: ScreenName) {
  const [nav, setNav] = useState<Nav>({ stack: [first], dir: "fade", n: 0 });
  const current = nav.stack[nav.stack.length - 1];

  const go = useCallback((to: ScreenName) => {
    setNav((s) => {
      const cur = s.stack[s.stack.length - 1];
      if (to === cur) return s;
      if (s.stack[s.stack.length - 2] === to) return { stack: s.stack.slice(0, -1), dir: "back", n: s.n + 1 };
      return { stack: [...s.stack.slice(-30), to], dir: "fwd", n: s.n + 1 };
    });
  }, []);

  const jump = useCallback((to: ScreenName) => {
    setNav((s) => ({ stack: [to], dir: "fade", n: s.n + 1 }));
  }, []);

  const back = useCallback(() => {
    setNav((s) => (s.stack.length > 1 ? { stack: s.stack.slice(0, -1), dir: "back", n: s.n + 1 } : s));
  }, []);

  /** Click handler for a screen: follows any `[data-to]` element that was tapped. Returns true if it navigated. */
  const tap = useCallback(
    (e: MouseEvent): boolean => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-to]");
      if (!el) return false;
      e.preventDefault();
      const to = el.dataset.to ?? "";
      if (!isScreen(to)) return false;
      go(to);
      return true;
    },
    [go],
  );

  return { current, dir: nav.dir, key: `${current}-${nav.n}`, canGoBack: nav.stack.length > 1, go, jump, back, tap };
}
