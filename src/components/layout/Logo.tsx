/** Typographic wordmark created for the concept (not the official Vozilo logo). */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span className="flex items-baseline gap-2 leading-none">
        <span className="font-display text-[1.75rem] tracking-tight">Vozilo</span>
        <span className="eyebrow text-[0.5625rem] tracking-[0.42em] text-silver">Motors</span>
      </span>
    </span>
  );
}
