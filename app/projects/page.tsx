import PageIntro from "@/components/PageIntro";
import { ProjectsSection } from "@/components/SiteSections";
import { createPageMetadata } from "@/lib/metadata";

const title = "Construction Portfolio in Nepal";
const description =
  "Browse the residential construction, interior design, renovation, and architectural design categories represented in Akin's portfolio.";

export const metadata = createPageMetadata(title, description, "/projects");

export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        kicker="Our Work"
        title={title}
        description={description}
      />
      <ProjectsSection />
    </>
  );
}
