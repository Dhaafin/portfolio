import HeroSection from "./hero/HeroSection";
import AboutSection from "./molecules/AboutSection";
import { getLandingProjects } from "@/services/projects";
import { getLandingExperiences } from "@/services/experiences";
import { getLandingCertifications } from "@/services/certifications";

const LandingPageOrganism = async () => {
  const [projects, experiences, certifications] = await Promise.all([
    getLandingProjects(),
    getLandingExperiences(),
    getLandingCertifications(),
  ]);

  return (
    <div className="bg-background">
      <HeroSection />

      <section id="identity">
        <AboutSection
          projects={projects || []}
          experiences={experiences || []}
          certifications={certifications || []}
        />
      </section>
    </div>
  );
};

export default LandingPageOrganism;
