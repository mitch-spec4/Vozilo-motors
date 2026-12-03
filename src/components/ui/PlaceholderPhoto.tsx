import Image from "next/image";
import { cn } from "@/lib/format";
import type { BodyType } from "@/lib/stock/types";

/**
 * Stand-in photography. The real vehicle and site photography this project shipped with belonged to another,
 * real dealership and was removed rather than relabelled; this renders a tasteful generated graphic in its
 * place until real photos are uploaded (Admin → Stock for vehicles, Admin → Settings → Branding for site
 * imagery). Any `src`/`image` value starting with "gen:" is one of these tokens, not a file. Vehicle graphics
 * vary by body type and by the listing's own colour, and by photo index within a listing, so a catalogue of
 * them doesn't look identical — but they stay visibly illustrations, never a stand-in that could pass for a photo.
 */
export const isPlaceholder = (src: string | null | undefined): src is string => !!src && src.startsWith("gen:");

/**
 * True for a labelled representative/stock photo (a real photo of the same make, model and generation, sourced
 * because no admin photo has been uploaded yet — see `src/lib/stock/seed.ts`'s `representativePhotos` map and
 * `public/images/stock/SOURCES.md`). Callers that render this image must show the "stock photo" disclaimer;
 * once the admin uploads a real photo of the actual vehicle it replaces this path and the badge stops showing.
 */
export const isRepresentativePhoto = (src: string | null | undefined): boolean => !!src && src.startsWith("/images/stock/");

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(h, 31) + s.charCodeAt(i)) >>> 0;
  return h;
}

/** One simplified side-profile silhouette per body style, sharing the same wheelbase so they line up. */
const bodyPaths: Record<BodyType, string> = {
  SUV: "M8 58 L28 58 L44 24 L96 10 L192 10 L222 30 L258 58 L264 58",
  Saloon: "M8 60 L26 60 L42 30 L82 14 L138 14 L168 32 L184 36 L250 44 L260 50 L264 50 L264 60",
  Hatchback: "M20 60 L36 60 L50 30 L86 14 L136 14 L156 34 L168 60 L230 60",
  Wagon: "M8 60 L26 60 L40 30 L80 16 L204 16 L224 28 L240 60 L264 60",
  Pickup: "M8 60 L24 60 L38 30 L70 16 L120 16 L134 36 L134 44 L250 44 L258 60 L264 60",
  Van: "M8 56 L24 56 L24 20 L230 20 L250 40 L258 56 L264 56",
  "Coupé": "M8 62 L26 62 L46 32 L92 16 L148 20 L190 40 L240 50 L260 54 L264 54 L264 62",
  Convertible: "M8 62 L26 62 L46 36 L252 36 L260 52 L264 52 L264 62",
  Truck: "M8 56 L22 56 L22 18 L130 18 L130 40 L256 40 L256 56 L264 56",
  Other: "M8 58 L28 58 L44 24 L96 10 L192 10 L222 30 L258 58 L264 58",
};

/** Approximate hex for common listing colours; anything unrecognised falls back to the hashed hue. */
function colourHex(colour: string | undefined, fallbackHue: number) {
  const c = (colour ?? "").toLowerCase();
  const match = [
    [/black/, "#1c1c1e"],
    [/white|pearl|ivory/, "#e7e7ea"],
    [/silver/, "#c7c9cc"],
    [/gr[ea]y/, "#8a8d91"],
    [/red|maroon|crimson/, "#b32a2a"],
    [/blue|navy/, "#355c9e"],
    [/green/, "#3a7d50"],
    [/gold/, "#b8972f"],
    [/beige|champagne|cream|sand/, "#cbb996"],
    [/brown|bronze/, "#6b4a35"],
    [/orange/, "#c76a28"],
    [/yellow/, "#c9a93a"],
    [/purple/, "#6a4c93"],
  ].find(([re]) => (re as RegExp).test(c));
  return match ? (match[1] as string) : `hsl(${fallbackHue} 25% 55%)`;
}

type Props = {
  seed: string;
  /** A short caption shown over the graphic, e.g. "2019 Toyota Fielder". Only ever vehicle data, never raw alt text. */
  label?: string;
  variant?: "scene" | "vehicle";
  body?: BodyType;
  colour?: string;
  fill?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

export function PlaceholderPhoto({ seed, label, variant = "scene", body, colour, fill, className, style }: Props) {
  const h = hash(seed);
  const hue = h % 360;
  const id = `ph${h}`;
  const carHue = (hue + 150) % 360;
  const car = colourHex(colour, carHue);
  // The trailing "-<n>" in a vehicle seed (gen:<id>-<n>) is the photo index: gives each shot in a gallery a
  // different, deterministic framing instead of repeating the same one.
  const index = Number(seed.match(/-(\d+)$/)?.[1] ?? 0);
  const framing = index % 3;
  const carTransform = framing === 1 ? "translate(336,0) scale(-1,1)" : framing === 2 ? "translate(-40,18) scale(1.22)" : undefined;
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
          <g transform={`translate(68,148)${carTransform ? ` ${carTransform}` : ""}`}>
            <path d={bodyPaths[body ?? "SUV"]} fill={car} fillOpacity="0.5" stroke={car} strokeOpacity="0.9" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
            <path d="M8 58 L8 74 L264 74 L264 58" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
            <circle cx="54" cy="76" r="14" fill="#101010" stroke="#fff" strokeOpacity="0.4" strokeWidth="2" />
            <circle cx="218" cy="76" r="14" fill="#101010" stroke="#fff" strokeOpacity="0.4" strokeWidth="2" />
            <path d="M30 28 L220 20" stroke="#fff" strokeOpacity="0.22" strokeWidth="6" strokeLinecap="round" />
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
 * `fill` and fixed `width`/`height` usage, matching the call sites it replaces. `variant`/`body`/`colour`/`label`
 * are forwarded to the placeholder only — ignored once a real photo replaces the token.
 */
export function SceneImage({
  src,
  alt,
  className,
  sizes,
  priority,
  variant,
  body,
  colour,
  label,
  ...rest
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  variant?: "scene" | "vehicle";
  body?: BodyType;
  colour?: string;
  label?: string;
} & ({ fill: true; style?: React.CSSProperties } | { fill?: false; width: number; height: number })) {
  if (isPlaceholder(src)) {
    const style = rest.fill ? rest.style : { aspectRatio: `${rest.width} / ${rest.height}` };
    return (
      <PlaceholderPhoto seed={src} variant={variant} body={body} colour={colour} label={label} fill={!!rest.fill} className={cn(!rest.fill && "w-full", className)} style={style} />
    );
  }
  return rest.fill ? (
    <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={className} style={rest.style} />
  ) : (
    <Image src={src} alt={alt} width={rest.width} height={rest.height} priority={priority} sizes={sizes} className={className} />
  );
}
