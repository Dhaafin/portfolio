import { EDUCATION_CONTENT } from "@/config/education.config";
import EducationFigureCard from "./molecules/EducationFigureCard";

export default function EducationEditorialSection({
  heading = EDUCATION_CONTENT.heading,
  items = EDUCATION_CONTENT.items,
}) {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="pt-lg md:pt-xl border-t border-light-outline-variant flex flex-col gap-lg"
    >
      <h2
        id="education-heading"
        className="font-headline text-headline-sm text-light-on-surface"
      >
        {heading}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-lg md:gap-xl">
        {items.map((item) => (
          <EducationFigureCard
            key={item.id}
            institution={item.institution}
            subtitle={item.subtitle}
            image={item.image}
            imageAlt={item.imageAlt}
          />
        ))}
      </div>
    </section>
  );
}
