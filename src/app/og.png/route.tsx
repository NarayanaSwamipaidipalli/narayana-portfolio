import { ImageResponse } from "next/og";
import { site } from "@/content/site";

// A route handler (rather than the `opengraph-image` file convention) so the
// static export writes `og.png` with a real extension. Social crawlers reject
// images served without an image content type.
export const dynamic = "force-static";

/** Social share card (1200×630), rendered to a static PNG during the build. */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#020617",
          backgroundImage:
            "radial-gradient(circle at 12% 0%, rgba(37,99,235,0.55), transparent 48%), radial-gradient(circle at 100% 100%, rgba(124,58,237,0.5), transparent 50%)",
          color: "#f8fafc",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #2563eb, #7c3aed)",
              fontSize: 26,
              letterSpacing: -1,
            }}
          >
            {site.initials}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#cbd5e1" }}>{site.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.05, letterSpacing: -3 }}>
            <div style={{ display: "flex" }}>I build software that solves</div>
            <div style={{ display: "flex" }}>real problems.</div>
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#93c5fd" }}>{site.roles.join("  ·  ")}</div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#94a3b8" }}>
          <div style={{ display: "flex" }}>B.Tech CSE · Class of 2028</div>
          <div style={{ display: "flex" }}>{site.location}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
