import SiteExperience from "@/components/SiteExperience";
import {
  AboutSection,
  AdvantagesSection,
  ContactSection,
  HeroSection,
  PartnerSection,
  ProcessSection,
  ProjectsSection,
  QualitySection,
  ServicesSection,
  SiteFooter,
  SiteHeader,
  TeamSection,
} from "@/components/SiteSections";

export default function HomePage() {
  return (
    <SiteExperience>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <AdvantagesSection />
        <ProjectsSection />
        <QualitySection />
        <PartnerSection />
        <TeamSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </SiteExperience>
  );
}
