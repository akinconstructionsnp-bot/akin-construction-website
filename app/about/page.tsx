import PageIntro from "@/components/PageIntro";
import {
  AboutSection,
  AdvantagesSection,
  PartnerSection,
  QualitySection,
} from "@/components/SiteSections";
import { createPageMetadata } from "@/lib/metadata";

const title = "Private Construction Company in Birgunj";
const description =
  "Meet Akin Construction and Engineering Consultants, founded in 2025 in Birgunj. Our in-house architects support projects throughout Nepal, including Pokhara.";

export const metadata = createPageMetadata(title, description, "/about");

export default function AboutPage() {
  return (
    <>
      <PageIntro
        kicker="Who We Are"
        title={title}
        description={description}
      />
      <AboutSection />
      <AdvantagesSection />
      <QualitySection />
      <PartnerSection />
    </>
  );
}
