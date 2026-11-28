import Text from "@/components/atoms/Text";
import { EDUCATION_CONTENT } from "@/config/education.config";
import EducationFigureCard from "./molecules/EducationFigureCard";

export default function EducationSection({
  heading = EDUCATION_CONTENT.heading,
  items = EDUCATION_CONTENT.items,
}) {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="pt-lg md:pt-xl border-t border-light-outline-variant flex flex-col gap-lg"
    >
      <Text as="h2" id="education-heading" variant="headline-sm" tone="light">
        {heading}
      </Text>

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
