import { ImageResponse } from "next/og";
import { getSiteSettings } from "@/lib/settings/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated social-share image: the monogram and wordmark on the brand's dark background. */
export default async function OgImage() {
  const { business } = await getSiteSettings();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#101010",
          color: "#f4f4f2",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <svg width="92" height="92" viewBox="0 0 40 40" fill="none">
            <rect x="1" y="1" width="38" height="38" rx="10" stroke="#b8872f" strokeOpacity="0.4" />
            <rect x="11" y="8" width="4" height="24" rx="1" fill="#b8872f" />
            <rect x="25" y="8" width="4" height="24" rx="1" fill="#b8872f" />
            <rect x="11" y="18" width="18" height="4" rx="1" fill="#b8872f" />
            <path d="M8 32 L32 8" stroke="#b8872f" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 72, fontWeight: 600, letterSpacing: "-0.02em" }}>{business.name.replace(/\s*Motors$/i, "")}</div>
            <div style={{ fontSize: 22, letterSpacing: "0.3em", color: "#c4c4c4", marginTop: 4 }}>MOTORS</div>
          </div>
        </div>
        <div style={{ fontSize: 24, color: "#858585", marginTop: 32 }}>{business.tagline}</div>
      </div>
    ),
    { ...size },
  );
}
