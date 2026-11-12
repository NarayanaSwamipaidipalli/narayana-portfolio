import Image from "next/image";
import { media, type MediaKey } from "@/content/media";

type Props = {
  asset: MediaKey;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
};

/** Static srcsets: no image server or paid image service required. */
export function ResponsiveImage({ asset, alt, sizes, className, eager = false }: Props) {
  const image = media[asset];
  const fallback = image.variants[image.variants.length - 1];
  return (
    <picture>
      <source type="image/webp" srcSet={image.variants.map((v) => `${v.src} ${v.width}w`).join(", ")} sizes={sizes} />
      <Image
        unoptimized
        src={fallback.src}
        alt={alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        className={className}
      />
    </picture>
  );
}
