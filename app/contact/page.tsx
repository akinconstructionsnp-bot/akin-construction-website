import PageIntro from "@/components/PageIntro";
import { ContactSection } from "@/components/SiteSections";
import { createPageMetadata } from "@/lib/metadata";

const title = "Contact Akin Construction in Birgunj";
const description =
  "Contact Akin, a private construction company in Birgunj serving projects throughout Nepal, or send a project enquiry by WhatsApp or email.";

export const metadata = createPageMetadata(title, description, "/contact");

export default function ContactPage() {
  return (
    <>
      <PageIntro
        kicker="Start a Conversation"
        title={title}
        description={description}
      />
      <ContactSection />
    </>
  );
}
