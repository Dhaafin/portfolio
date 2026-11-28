import Image from "next/image";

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
        <span className="font-body text-body-md text-light-on-surface">
          {institution}
        </span>
        <span className="font-body text-body-sm text-light-muted">
          {subtitle}
        </span>
      </figcaption>
    </figure>
  );
}
