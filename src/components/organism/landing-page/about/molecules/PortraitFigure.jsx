import Image from "next/image";

export default function PortraitFigure({ src, alt, caption }) {
  return (
    <figure className="w-44 md:w-full md:col-start-1 md:row-start-1 md:row-span-2">
      <div className="relative aspect-[4/5] w-full bg-light-surface-container-low border border-light-outline-variant overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 176px, 200px"
          className="object-cover object-top"
          priority
        />
      </div>
      {caption && (
        <figcaption className="font-body text-body-sm text-light-muted mt-sm">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
