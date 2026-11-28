import Image from "next/image";
import Text from "@/components/atoms/Text";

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
        <Text as="figcaption" variant="body-sm" tone="light-muted" className="mt-sm">
          {caption}
        </Text>
      )}
    </figure>
  );
}
