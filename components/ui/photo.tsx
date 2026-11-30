import Image, { type StaticImageData } from "next/image";

export function Photo({
  src,
  alt,
  sizes,
  className = "",
  position = "center",
  priority = false,
  drift = false,
}: {
  src: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
  position?: string;
  priority?: boolean;
  drift?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden bg-surface ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={60}
        preload={priority}
        fetchPriority={priority ? "high" : undefined}
        className={`object-cover ${drift ? "drift" : ""}`}
        style={{ objectPosition: position }}
      />
    </div>
  );
}
