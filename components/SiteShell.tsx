"use client";

import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import SiteExperience from "@/components/SiteExperience";

interface SiteShellProps {
  children: ReactNode;
}

export default function SiteShell({ children }: SiteShellProps) {
  const pathname = usePathname();
  const [showIntroOnInitialRoute] = useState(() => pathname === "/");

  return (
    <SiteExperience showIntro={showIntroOnInitialRoute}>
      {children}
    </SiteExperience>
  );
}
