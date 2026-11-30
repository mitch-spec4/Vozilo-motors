import Image from "next/image";

/** Vozilo's own mark (from the existing website) beside a light wordmark that reads on dark backgrounds. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className ?? ""}`}>
      <Image src="/images/brand/logo-mark.png" alt="" width={400} height={218} priority className="h-8 w-auto" />
      <span className="flex items-baseline gap-2 leading-none">
        <span className="font-display text-[1.75rem] tracking-tight">Vozilo</span>
        <span className="eyebrow text-[0.5625rem] tracking-[0.42em] text-silver">Motors</span>
      </span>
    </span>
  );
}
