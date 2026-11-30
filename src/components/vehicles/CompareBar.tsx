"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Scale, X } from "lucide-react";
import { useSlugList } from "@/lib/slugStore";
import { COMPARE_KEY, COMPARE_MAX } from "./CompareButton";

/** Appears once a vehicle has been added to the comparison, with a shortcut to the side-by-side view. */
export function CompareBar() {
  const { list, ready, clear } = useSlugList(COMPARE_KEY, COMPARE_MAX);
  const path = usePathname();
  if (!ready || list.length === 0 || path === "/compare") return null;
  return (
    <div className="fixed bottom-4 left-4 z-40 flex items-center gap-1 rounded-full border border-white/20 bg-charcoal/95 p-1 shadow-2xl backdrop-blur">
      <Link href="/compare" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-ink hover:bg-silver">
        <Scale aria-hidden className="size-3.5" /> Compare ({list.length})
      </Link>
      <button type="button" onClick={clear} aria-label="Clear comparison" className="grid size-9 place-items-center rounded-full text-silver hover:text-white">
        <X aria-hidden className="size-4" />
      </button>
    </div>
  );
}
