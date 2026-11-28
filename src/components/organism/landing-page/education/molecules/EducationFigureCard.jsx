import Image from "next/image";
import Text from "@/components/atoms/Text";

export default function EducationFigureCard({
  institution,
  subtitle,
  image,
  imageAlt,
}) {
  return (
    <figure className="flex flex-col gap-sm">
      <div className="relative aspect-[16/10] w-full bg-light-surface-container-low border border-light-outline-variant overflow-hidden">
        <Image
          src={image}
          alt={imageAlt || institution}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <figcaption className="flex flex-col gap-xs pt-xs">
        <Text as="span" variant="body-md" tone="light">
          {institution}
        </Text>
        <Text as="span" variant="body-sm" tone="light-muted">
          {subtitle}
        </Text>
      </figcaption>
    </figure>
  );
}
