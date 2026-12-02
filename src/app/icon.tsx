import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Generated favicon: the same gold "H" monogram as the header logo, on dark ink. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#101010",
          borderRadius: 7,
        }}
      >
        <svg width="22" height="22" viewBox="0 0 40 40" fill="none">
          <rect x="11" y="8" width="4" height="24" rx="1" fill="#b8872f" />
          <rect x="25" y="8" width="4" height="24" rx="1" fill="#b8872f" />
          <rect x="11" y="18" width="18" height="4" rx="1" fill="#b8872f" />
          <path d="M8 32 L32 8" stroke="#b8872f" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
