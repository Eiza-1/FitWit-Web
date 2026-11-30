import type { StaticImageData } from "next/image";
import { Photo } from "@/components/ui/photo";

export function PageHero({
  title,
  lede,
  image,
  alt,
  position,
  children,
}: {
  title: React.ReactNode;
  lede: string;
  image: StaticImageData;
  alt: string;
  position?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative lg:grid lg:min-h-[44rem] lg:grid-cols-2">
      <div className="px-[clamp(1.25rem,4.5vw,4rem)] pt-16 pb-12 lg:flex lg:flex-col lg:justify-center lg:py-24 lg:pl-[max(4.5vw,calc((100vw-88rem)/2+4rem))]">
        <h1 className="display text-[clamp(2.6rem,10vw,4.5rem)] lg:text-[clamp(3.5rem,5vw,5.5rem)]">
          {title}
        </h1>
        <p className="lede mt-7 max-w-lg">{lede}</p>
        {children && <div className="mt-9">{children}</div>}
      </div>
      <Photo
        src={image}
        alt={alt}
        priority
        position={position}
        sizes="(min-width: 64rem) 50vw, 100vw"
        className="slant-left aspect-[4/3] lg:aspect-auto"
      />
    </section>
  );
}
