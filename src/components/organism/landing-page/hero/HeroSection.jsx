import { HERO_CONTENT } from "@/config/hero.config";
import HeroStatement from "./molecules/HeroStatement";

export default function HeroSection({
  headline = HERO_CONTENT.headline,
  subtitle = HERO_CONTENT.subtitle,
}) {
  return (
    <div className="bg-dark-surface text-dark-on-surface px-md md:px-xl md:min-h-[calc(100svh-var(--editorial-header-desktop-h))] flex flex-col">
      <div className="w-full max-w-reading-max mx-auto flex-1 flex flex-col md:justify-center">
        <section
          id="top"
          aria-label="Introduction"
          className="pt-xl pb-section md:py-section"
        >
          <HeroStatement headline={headline} subtitle={subtitle} />
        </section>
      </div>
    </div>
  );
}
