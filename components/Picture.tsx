/* GitHub Pages can't run next/image's optimiser, so responsive AVIF/WebP
   variants are pre-built (scripts/build-images.py) and served with <picture>. */
import { IMAGES, type ImageName } from "@/lib/images";
import { asset } from "@/lib/site";

interface PictureProps {
  name: ImageName;
  /** The `sizes` attribute: how wide the image is shown, e.g. "(min-width: 768px) 50vw, 100vw". */
  sizes?: string;
  alt?: string;
  className?: string;
  imgClassName?: string;
  /** For the first, largest image on screen. */
  priority?: boolean;
}

export default function Picture({
  name,
  sizes = "100vw",
  alt,
  className,
  imgClassName,
  priority = false,
}: PictureProps) {
  const image = IMAGES[name];
  const srcSet = (ext: "avif" | "webp") =>
    image.widths.map((w) => `${asset(`/images/${name}-${w}.${ext}`)} ${w}w`).join(", ");
  const fallback = image.widths[Math.min(1, image.widths.length - 1)];

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <img
        src={asset(`/images/${name}-${fallback}.webp`)}
        srcSet={srcSet("webp")}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={alt ?? image.alt}
        // Slides sit side by side off-screen, where native lazy-loading never
        // fires until the slide arrives. Load eagerly, but behind the hero.
        loading="eager"
        fetchPriority={priority ? "high" : "low"}
        decoding={priority ? "sync" : "async"}
        className={imgClassName}
      />
    </picture>
  );
}
