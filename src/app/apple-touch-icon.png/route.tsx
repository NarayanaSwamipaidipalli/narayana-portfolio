import { renderBrandMark } from "@/lib/brand-mark";

// A route handler (rather than the `apple-icon` file convention) so the
// static export writes a real `.png` file that any host serves correctly.
export const dynamic = "force-static";

export function GET() {
  return renderBrandMark(180);
}
