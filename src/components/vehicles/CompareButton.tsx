"use client";

import { Scale } from "lucide-react";
import { cn } from "@/lib/format";
import { toast } from "@/components/ui/Toaster";
import { useSlugList } from "@/lib/slugStore";

export const COMPARE_KEY = "vz-compare";
export const COMPARE_MAX = 3;

/** Adds a vehicle to the (up to three) side-by-side comparison. */
export function CompareButton({ slug, title, variant = "card" }: { slug: string; title: string; variant?: "card" | "detail" }) {
  const { list, ready, full, toggle } = useSlugList(COMPARE_KEY, COMPARE_MAX);
  const on = ready && list.includes(slug);
  const blocked = ready && full && !on;
  const flip = () => {
    toggle(slug);
    toast(on ? "Removed from comparison" : `Added to comparison (${list.length + 1} of ${COMPARE_MAX})`);
  };
  const label = on ? `Remove ${title} from comparison` : blocked ? `Comparison is full (${COMPARE_MAX} vehicles)` : `Compare ${title}`;

  if (variant === "detail") {
    return (
      <button
        type="button"
        onClick={flip}
        aria-pressed={on}
        aria-label={label}
        disabled={blocked}
        className={cn(
          "inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors disabled:opacity-50",
          on ? "border-white bg-white text-ink" : "border-white/15 text-silver hover:border-white hover:text-white",
        )}
      >
        <Scale aria-hidden className="size-3.5" />
        {on ? "In comparison" : "Compare"}
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={flip}
      aria-pressed={on}
      aria-label={label}
      disabled={blocked}
      className={cn("relative z-20 grid size-10 place-items-center rounded-full text-white backdrop-blur transition-colors disabled:opacity-40", on ? "bg-white text-ink" : "bg-black/55 hover:bg-black/80")}
    >
      <Scale aria-hidden className={cn("size-[1.125rem]", on && "text-ink")} />
    </button>
  );
}
