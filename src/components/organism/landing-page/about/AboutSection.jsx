import Text from "@/components/atoms/Text";
import { ABOUT_CONTENT } from "@/config/about.config";
import PortraitFigure from "./molecules/PortraitFigure";
import AboutProse from "./molecules/AboutProse";

export default function AboutSection({
  heading = ABOUT_CONTENT.heading,
  portrait = ABOUT_CONTENT.portrait,
  lead = ABOUT_CONTENT.lead,
  secondary = ABOUT_CONTENT.secondary,
}) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="grid grid-cols-1 md:grid-cols-[200px_1fr] md:grid-rows-[auto_1fr] gap-y-lg md:gap-y-md md:gap-x-xl items-start"
    >
      <Text
        as="h2"
        id="about-heading"
        variant="headline-sm"
        tone="light"
        className="md:col-start-2 md:row-start-1"
      >
        {heading}
      </Text>

      <PortraitFigure
        src={portrait.src}
        alt={portrait.alt}
        caption={portrait.caption}
      />

      <AboutProse lead={lead} secondary={secondary} />
    </section>
  );
}
