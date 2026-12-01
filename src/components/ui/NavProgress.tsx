"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/** A thin bar that starts the moment a link is tapped and ends when the new page arrives, so a slow connection never feels like "nothing happened". */
export function NavProgress() {
  const key = `${usePathname()}?${useSearchParams().toString()}`;
  const [from, setFrom] = useState<string | null>(null);
  const loading = from === key; // tapped on this page and still here

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download") || a.origin !== location.origin) return;
      if (a.pathname === location.pathname && a.search === location.search) return; // same page or an in-page jump
      setFrom(`${location.pathname}?${new URLSearchParams(location.search).toString()}`);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!loading) return;
    const t = window.setTimeout(() => setFrom(null), 10_000); // never stay stuck if a tap led nowhere
    return () => window.clearTimeout(t);
  }, [loading]);

  return loading ? (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-0.5 overflow-hidden">
      <div className="nav-load h-full w-full bg-white" />
    </div>
  ) : null;
}
