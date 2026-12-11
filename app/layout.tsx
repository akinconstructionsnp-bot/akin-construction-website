import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteShell from "@/components/SiteShell";
import { SiteFooter } from "@/components/SiteSections";
import { contactDetails, services, siteUrl } from "@/lib/site-content";
import "./globals.css";

const siteTitle = "Construction Company in Birgunj, Nepal | Akin";
const siteDescription =
  "Akin is a Birgunj-based construction company serving projects across Nepal, including Pokhara, with resort construction, in-house architectural design, renovation, and controlled demolition.";
const businessName =
  "Akin Construction and Engineering Consultants Pvt. Ltd.";
const businessId = `${siteUrl}/#business`;
const logoUrl = `${siteUrl}/images/brand/logo.PNG`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  applicationName: "Akin Construction",
  keywords: [
    "construction company in Birgunj",
    "construction in Nepal",
    "engineering consultancy in Nepal",
    "renovation company in Nepal",
    "demolition company in Nepal",
    "resort construction in Pokhara",
    "interior design solutions in Nepal",
  ],
  authors: [{ name: businessName, url: siteUrl }],
  creator: businessName,
  publisher: businessName,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_NP",
    url: siteUrl,
    siteName: businessName,
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: logoUrl,
        width: 500,
        height: 500,
        alt: "Akin Construction and Engineering Consultants logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [logoUrl],
  },
  icons: {
    icon: "/images/brand/logo.PNG",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: businessName,
      inLanguage: "en",
      publisher: { "@id": businessId },
    },
    {
      "@type": "GeneralContractor",
      "@id": businessId,
      name: businessName,
      url: siteUrl,
      description: siteDescription,
      telephone: contactDetails.phone,
      email: contactDetails.email,
      foundingDate: "2025",
      logo: logoUrl,
      image: logoUrl,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Birgunj",
        addressRegion: "Madhesh Province",
        addressCountry: "NP",
      },
      areaServed: [
        { "@type": "Country", name: "Nepal" },
        { "@type": "City", name: "Pokhara" },
      ],
      founder: [
        { "@type": "Person", name: "Er. Raj Singh Yadav" },
        { "@type": "Person", name: "Er. Harish Deuba" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Construction and engineering services",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
          },
        })),
      },
    },
  ],
};

const structuredDataJson = JSON.stringify(structuredData).replace(
  /</g,
  "\\u003c",
);

export const viewport: Viewport = {
  themeColor: "#183B35",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredDataJson }}
        />
        <SiteShell>
          <SiteHeader />
          <main className="site-main">{children}</main>
          <SiteFooter />
        </SiteShell>
      </body>
    </html>
  );
}
