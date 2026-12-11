import PageIntro from "@/components/PageIntro";
import { ProcessSection } from "@/components/SiteSections";
import { createPageMetadata } from "@/lib/metadata";

const title = "Construction Project Process in Nepal";
const description =
  "See how Akin's project delivery process moves through consultation, design, planning, construction, quality checks, and handover.";

export const metadata = createPageMetadata(title, description, "/process");

export default function ProcessPage() {
  return (
    <>
      <PageIntro
        kicker="How We Work"
        title={title}
        description={description}
      />
      <ProcessSection />
    </>
  );
}
