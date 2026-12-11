import PageIntro from "@/components/PageIntro";
import {
  HomeRenovationIdeasSection,
  ServicesSection,
} from "@/components/SiteSections";
import { createPageMetadata } from "@/lib/metadata";

const title = "Construction, Renovation & Demolition in Nepal";
const description =
  "Akin offers affordable and premium construction options, renovation, controlled demolition, in-house architectural design, and resort construction in Nepal, including Pokhara.";

export const metadata = createPageMetadata(title, description, "/services");

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        kicker="What We Do"
        title={title}
        description={description}
      />
      <ServicesSection />
      <HomeRenovationIdeasSection />
    </>
  );
}
