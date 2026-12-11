import { introStages } from "@/lib/site-content";
import Image from "next/image";

interface BuildIntroProps {
  progress: number;
  stageIndex: number;
  done: boolean;
}

export default function BuildIntro({
  progress,
  stageIndex,
  done,
}: BuildIntroProps) {
  const stage = introStages[stageIndex];

  return (
    <div
      id="build-intro"
      className={done ? "done" : undefined}
      aria-label="Website construction animation"
    >
      <div className="intro-top">
        <div className="brand-lockup">
          <Image
            src="/images/brand/noBgLogo.png"
            alt="AKIN Construction & Engineering Consultants Pvt. Ltd."
            width={500}
            height={500}
            className="brand-logo"
          />
        </div>
        <div className="intro-tag">A different kind of welcome</div>
      </div>

      <div className="build-stage">
        <div className="eyebrow">Watch us build the AKIN experience</div>
        <h1 className="intro-title" id="stage-title">
          {stage.title}
        </h1>
        <p className="intro-copy" id="stage-copy">
          {stage.copy}
        </p>
        <div
          className="scene build-site"
          id="build-site"
          aria-label="Construction workers and excavator building a brick structure"
        >
          <div className="site-ground" />
          <div className="scaffold-frame" />
          <div className="masonry-wall" />
          {[0, 1, 2].map((worker) => (
            <div
              className={`worker worker-${["one", "two", "three"][worker]}`}
              key={worker}
              aria-hidden="true"
            >
              <i className="head" />
              <i className="torso" />
              <i className="legs" />
              <i className="arm" />
              <i className="tool" />
            </div>
          ))}
          <div className="dust-cloud dust-a" />
          <div className="dust-cloud dust-b" />
          <div className="dust-cloud dust-c" />
          <div
            className="site-excavator"
            id="site-excavator"
            aria-label="Excavator working at the construction site"
          >
            <div className="exc-track" />
            <div className="exc-body">
              <div className="exc-cabin">
                <b>AKIN</b>
              </div>
              <div className="exc-counter" />
            </div>
            <div className="exc-boom" />
            <div className="exc-stick" />
            <div className="exc-bucket" />
          </div>
        </div>

        <div className="progress-area">
          <div className="progress-meta">
            <span>{stage.label}</span>
            <span className="percent">{String(progress).padStart(2, "0")}%</span>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-label="Construction animation progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="stage-dots">
            {["PLAN", "BUILD", "DESIGN", "FINISH", "COMPLETE"].map(
              (label, index) => (
                <span
                  className={index <= stageIndex ? "active" : undefined}
                  aria-current={index === stageIndex ? "step" : undefined}
                  key={label}
                >
                  {String(index + 1).padStart(2, "0")} · {label}
                </span>
              ),
            )}
          </div>
        </div>
      </div>

      <div className="intro-bottom">
        <div className="sound-note">
          <i className="pulse" />
          A WEBSITE BUILT LIKE A STRUCTURE
        </div>
        <div>BUILT WITH PURPOSE · AKIN</div>
      </div>
    </div>
  );
}
