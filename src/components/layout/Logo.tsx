import Image from "next/image";
import { cn } from "@/lib/format";
import { business } from "@/lib/site";

/**
 * The site's mark: a coded SVG monogram (crisp at any size, no image file to ship) plus the wordmark.
 * `logoUrl` (from Admin → Settings → Branding) swaps in an uploaded logo image in place of the monogram.
 * `name` overrides the business name (from Admin → Settings), split into a large first part and a small
 * tracked-out last word, e.g. "HJN" + "MOTORS".
 * `compact` drops the last word and shrinks the name on narrow phones so the header has room for its buttons.
 */
export function Logo({
  className,
  compact,
  logoUrl,
  name = business.name,
}: {
  className?: string;
  compact?: boolean;
  logoUrl?: string | null;
  name?: string;
}) {
  const words = name.trim().split(/\s+/);
  const last = words.length > 1 ? words.pop() : undefined;
  return (
    <span className={`flex items-center gap-3 ${className ?? ""}`}>
      {logoUrl ? (
        <Image src={logoUrl} alt="" width={160} height={160} priority className="size-8 rounded-md object-contain" unoptimized />
      ) : (
        <Monogram className="size-8 shrink-0 text-brand-gold" />
      )}
      <span className="flex items-baseline gap-2 leading-none">
        <span className={cn("font-display tracking-tight", compact ? "text-2xl min-[380px]:text-[1.75rem]" : "text-[1.75rem]")}>
          {words.join(" ")}
        </span>
        {last && (
          <span className={cn("eyebrow text-[0.5625rem] tracking-[0.42em] text-silver", compact && "hidden min-[450px]:inline")}>{last}</span>
        )}
      </span>
    </span>
  );
}

/** Geometric "H" monogram with a diagonal accent — a crest rather than a literal letterform, so it reads at any size. */
function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={className} fill="none">
      <rect x="1" y="1" width="38" height="38" rx="10" stroke="currentColor" strokeOpacity="0.35" />
      <rect x="11" y="8" width="4" height="24" rx="1" fill="currentColor" />
      <rect x="25" y="8" width="4" height="24" rx="1" fill="currentColor" />
      <rect x="11" y="18" width="18" height="4" rx="1" fill="currentColor" />
      <path d="M8 32 L32 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}
