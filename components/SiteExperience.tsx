"use client";

import { useEffect, useState, type ReactNode } from "react";
import BuildIntro from "@/components/BuildIntro";
import { introStages } from "@/lib/site-content";

interface SiteExperienceProps {
  children: ReactNode;
  showIntro?: boolean;
}

export default function SiteExperience({
  children,
  showIntro = true,
}: SiteExperienceProps) {
  const [progress, setProgress] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);
  const [siteReady, setSiteReady] = useState(!showIntro);
  const [introVisible, setIntroVisible] = useState(showIntro);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    if (!showIntro) {
      setSiteReady(true);
      setIntroVisible(false);
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSiteReady(true);
      setIntroVisible(false);
      return;
    }

    document.body.style.overflow = "hidden";
    const startedAt = performance.now();
    let intervalId: number;
    let readyTimeoutId: number | undefined;
    let hideTimeoutId: number | undefined;

    intervalId = window.setInterval(() => {
      const currentProgress = Math.min(
        100,
        ((performance.now() - startedAt) / 6500) * 100,
      );
      const nextProgress = Math.floor(currentProgress);
      let nextStage = 0;

      for (let index = 1; index < introStages.length; index += 1) {
        if (currentProgress >= introStages[index].at) {
          nextStage = index;
        }
      }

      setProgress(nextProgress);
      setStageIndex(nextStage);

      if (currentProgress >= 100) {
        window.clearInterval(intervalId);
        readyTimeoutId = window.setTimeout(() => {
          setSiteReady(true);
          document.body.style.overflow = previousOverflow || "auto";
        }, 350);
        hideTimeoutId = window.setTimeout(() => {
          setIntroVisible(false);
        }, 1950);
      }
    }, 80);

    return () => {
      window.clearInterval(intervalId);
      if (readyTimeoutId !== undefined) {
        window.clearTimeout(readyTimeoutId);
      }
      if (hideTimeoutId !== undefined) {
        window.clearTimeout(hideTimeoutId);
      }
      document.body.style.overflow = previousOverflow;
    };
  }, [showIntro]);

  return (
    <div className={`site-experience${siteReady ? " site-ready" : ""}`}>
      {introVisible && (
        <BuildIntro
          progress={progress}
          stageIndex={stageIndex}
          done={siteReady}
        />
      )}
      <div id="site-dark-overlay" aria-hidden="true" />
      {children}
    </div>
  );
}
