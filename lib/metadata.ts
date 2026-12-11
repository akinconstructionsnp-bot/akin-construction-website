import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-content";

const businessName =
  "Akin Construction and Engineering Consultants Pvt. Ltd.";
const logoUrl = `${siteUrl}/images/brand/logo.PNG`;

export function createPageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const fullTitle = `${title} | Akin Construction`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_NP",
      url: `${siteUrl}${path === "/" ? "" : path}`,
      siteName: businessName,
      title: fullTitle,
      description,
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
      title: fullTitle,
      description,
      images: [logoUrl],
    },
  };
}
