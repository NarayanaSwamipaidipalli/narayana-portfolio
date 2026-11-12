import { ImageResponse } from "next/og";

/**
 * The "NS" monogram as a PNG, for places that cannot use /icon.svg
 * (iOS home screen, older Safari tabs). Rendered once at build time.
 * Keep the paths in sync with public/icon.svg.
 */
export function renderBrandMark(size: number): ImageResponse {
  const glyph = Math.round(size * 0.74);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #2563eb, #7c3aed)",
        }}
      >
        <svg width={glyph} height={glyph} viewBox="0 0 64 64" fill="none">
          <path
            d="M13 44V20l13 24V20"
            stroke="#fff"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M51 24.5c-1.6-3-4.3-4.5-7.6-4.5-4 0-6.9 2.3-6.9 5.8 0 7.7 14.9 4.2 14.9 12.3 0 3.7-3.1 6-7.4 6-3.9 0-6.8-1.8-8.2-5"
            stroke="#fff"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    { width: size, height: size },
  );
}
