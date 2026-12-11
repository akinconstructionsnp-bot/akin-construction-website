import PageIntro from "@/components/PageIntro";
import { TeamSection } from "@/components/SiteSections";
import { createPageMetadata } from "@/lib/metadata";

const title = "Akin's In-House Architects and Leadership";
const description =
  "Meet Akin's in-house architects and leadership team. The Birgunj-based company provides architectural design and engineering consultancy across Nepal.";

export const metadata = createPageMetadata(title, description, "/team");

export default function TeamPage() {
  return (
    <>
      <PageIntro
        kicker="The People Behind the Work"
        title={title}
        description={description}
      />
      <TeamSection />
    </>
  );
}
