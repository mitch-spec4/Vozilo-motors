import Image from "next/image";
import { cn } from "@/lib/format";

/** Vozilo's own mark (from the existing website) beside a light wordmark that reads on dark backgrounds. */
/** `compact` drops the word "Motors" and shrinks the name on narrow phones so the header has room for its buttons. */
export function Logo({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <span className={`flex items-center gap-3 ${className ?? ""}`}>
      <Image src="/images/brand/logo-mark.png" alt="" width={400} height={218} priority className="h-8 w-auto" />
      <span className="flex items-baseline gap-2 leading-none">
        <span className={cn("font-display tracking-tight", compact ? "text-2xl min-[380px]:text-[1.75rem]" : "text-[1.75rem]")}>Vozilo</span>
        <span className={cn("eyebrow text-[0.5625rem] tracking-[0.42em] text-silver", compact && "hidden min-[450px]:inline")}>Motors</span>
      </span>
    </span>
  );
}
