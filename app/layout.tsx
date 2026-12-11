import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "AKIN Construction & Engineering Consultants Pvt. Ltd. | Nepal",
  description:
    "Construction, engineering consultancy, architectural design, interior execution, renovation, and controlled demolition in Nepal.",
  icons: {
    icon: "/images/brand/logo.PNG",
  },
};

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
      <body>{children}</body>
    </html>
  );
}
