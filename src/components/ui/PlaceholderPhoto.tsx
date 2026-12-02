import Image from "next/image";
import { cn } from "@/lib/format";

/**
 * Stand-in photography. The real vehicle and site photography this project shipped with belonged to another,
 * real dealership and was removed rather than relabelled; this renders a tasteful generated graphic in its
 * place until real photos are uploaded (Admin → Stock for vehicles, Admin → Settings → Branding for site
 * imagery). Any `src`/`image` value starting with "gen:" is one of these tokens, not a file.
 */
export const isPlaceholder = (src: string | null | undefined): src is string => !!src && src.startsWith("gen:");

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(h, 31) + s.charCodeAt(i)) >>> 0;
  return h;
}

type Props = {
  seed: string;
  /** A short caption shown over the graphic, e.g. "2019 Toyota Fielder". Only ever vehicle data, never raw alt text. */
  label?: string;
  variant?: "scene" | "vehicle";
  fill?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

export function PlaceholderPhoto({ seed, label, variant = "scene", fill, className, style }: Props) {
  const h = hash(seed);
  const hue = h % 360;
  const id = `ph${h}`;
  return (
    <div aria-hidden className={cn(fill ? "absolute inset-0" : "relative block", "overflow-hidden bg-carbon", className)} style={style}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={`hsl(${hue} 36% 21%)`} />
            <stop offset="100%" stopColor={`hsl(${(hue + 36) % 360} 30% 10%)`} />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#${id})`} />
        <line x1="0" y1="225" x2="400" y2="225" stroke="#fff" strokeOpacity="0.08" />
        {variant === "vehicle" && (
          <g transform="translate(68,148)" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
            <path d="M8 58 L28 58 L44 24 L96 10 L192 10 L222 30 L258 58 L264 58" />
            <path d="M8 58 L8 74 L264 74 L264 58" />
            <circle cx="54" cy="76" r="14" />
            <circle cx="218" cy="76" r="14" />
          </g>
        )}
      </svg>
      {label && (
        <span className="absolute bottom-3 left-3 rounded-full bg-black/45 px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-wider text-white/75 backdrop-blur-sm">
          {label}
        </span>
      )}
    </div>
  );
}

/**
 * Drop-in replacement for `next/image` wherever the source may be a "gen:" placeholder token. Supports both
 * `fill` and fixed `width`/`height` usage, matching the call sites it replaces.
 */
export function SceneImage({
  src,
  alt,
  className,
  sizes,
  priority,
  ...rest
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
} & ({ fill: true; style?: React.CSSProperties } | { fill?: false; width: number; height: number })) {
  if (isPlaceholder(src)) {
    const style = rest.fill ? rest.style : { aspectRatio: `${rest.width} / ${rest.height}` };
    return <PlaceholderPhoto seed={src} fill={!!rest.fill} className={cn(!rest.fill && "w-full", className)} style={style} />;
  }
  return rest.fill ? (
    <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={className} style={rest.style} />
  ) : (
    <Image src={src} alt={alt} width={rest.width} height={rest.height} priority={priority} sizes={sizes} className={className} />
  );
}
