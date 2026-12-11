import {
  FaqSection,
  HeroSection,
  HomeOverviewSection,
  PartnerSection,
} from "@/components/SiteSections";
import { createPageMetadata } from "@/lib/metadata";
import { faqs, siteUrl } from "@/lib/site-content";

const siteTitle = "Construction Company in Birgunj, Nepal";
const siteDescription =
  "Akin is a Birgunj-based construction company serving projects across Nepal, including Pokhara, with resort construction, in-house architectural design, renovation, and controlled demolition.";

export const metadata = createPageMetadata(siteTitle, siteDescription, "/");

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${siteUrl}/#faq`,
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const faqStructuredDataJson = JSON.stringify(faqStructuredData).replace(
  /</g,
  "\\u003c",
);

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqStructuredDataJson }}
      />
      <HeroSection />
      <HomeOverviewSection />
      <PartnerSection />
      <FaqSection />
    </>
  );
}
