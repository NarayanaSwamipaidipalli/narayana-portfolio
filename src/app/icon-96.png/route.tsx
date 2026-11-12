import { renderBrandMark } from "@/lib/brand-mark";

// PNG fallback for browsers that do not support SVG favicons.
export const dynamic = "force-static";

export function GET() {
  return renderBrandMark(96);
}
