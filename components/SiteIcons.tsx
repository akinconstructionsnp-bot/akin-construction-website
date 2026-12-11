import type { ReactNode } from "react";

export type ServiceIconName =
  | "building"
  | "engineering"
  | "architecture"
  | "interior"
  | "renovation"
  | "demolition";

export function ServiceIcon({ name }: { name: ServiceIconName }) {
  const drawings: Record<ServiceIconName, ReactNode> = {
    building: (
      <>
        <path d="M4 21h16M6 21V5l6-2v18M12 9l6-2v14" />
        <path d="M8.5 8h1m-1 4h1m-1 4h1m5-5h1m-1 4h1" />
      </>
    ),
    engineering: (
      <path d="M4 21h16M6 21V4h12v17M6 9h12M6 14h12M10 4v17m4-17v17" />
    ),
    architecture: (
      <>
        <path d="M4 20 20 4M4 4h16v16H4z" />
        <path d="M4 12h8V4M15 20v-5h5" />
      </>
    ),
    interior: (
      <path d="M4 12v8h16v-8M3 12a3 3 0 0 1 6 0v3h6v-3a3 3 0 0 1 6 0M6 20v2m12-2v2" />
    ),
    renovation: (
      <path d="m14 6 4-4 4 4-4 4M3 21l11-11M11 5l8 8M3 21l4-1 1-4" />
    ),
    demolition: (
      <path d="M3 19h18M5 19v-3a7 7 0 0 1 14 0v3M12 9V6m-7 7 3 2m11-2-3 2" />
    ),
  };

  return (
    <svg
      className="service-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {drawings[name]}
    </svg>
  );
}

export type ContactIconName = "website" | "location" | "email" | "phone";

export function ContactIcon({ name }: { name: ContactIconName }) {
  const drawings: Record<ContactIconName, ReactNode> = {
    website: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    phone: <path d="M8 3h8v18H8zM10 6h4m-3 12h2" />,
  };

  return (
    <svg
      className="contact-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {drawings[name]}
    </svg>
  );
}
