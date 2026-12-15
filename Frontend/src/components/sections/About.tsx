import React, { useState } from "react";
import { Icon } from "@iconify/react";
import User from "../../data/user.json";

const CHIPS = [
  { icon: "mdi:web", label: "Full-Stack Development", className: "left-4 top-5" },
  { icon: "mdi:video-outline", label: "Video Editing", className: "right-4 top-24" },
  { icon: "mdi:palette-outline", label: "UI/UX Design", className: "bottom-5 left-4" },
];

const About: React.FC = () => {
  const [preparingResume, setPreparingResume] = useState(false);

  /* @react-pdf/renderer is ~1.4 MB of the old bundle — load it and the
     resume document only when the button is actually pressed (§1:
     nothing heavy on the initial-load path). */
  const downloadResume = async () => {
    if (preparingResume) return;
    setPreparingResume(true);
    try {
      const [{ pdf }, { default: ResumePDF }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("../resume/ResumePdf"),
      ]);
      const blob = await pdf(<ResumePDF />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Varoon-Kumar-Resume.pdf";
      link.click();
      URL.revokeObjectURL(url);
    } finally {
      setPreparingResume(false);
    }
  };

  return (
    <section id="about"className="section-shell section-alt">
      <div className="section-container">
        <div className="mb-12 flex flex-col items-center text-center">
          <p className="section-eyebrow">My Introduction</p>
          <h2 className="section-title mt-3">About Me</h2>
        </div>

        <div className="grid items-center gap-12 md:grid-cols-2 lg:gap-20">
          <div className="mx-auto w-full max-w-xl md:mx-0">
            <h3 className="cabinet text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-neutral-900 md:text-4xl">
              Building products, <br /> end to end
            </h3>

            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-neutral-700">
              {User.about.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#contact"className="btn-primary">
                Get in Touch
              </a>
              <button
                type="button"
                onClick={downloadResume}
                disabled={preparingResume}
                aria-busy={preparingResume}
                className="btn-primary disabled:opacity-70"
              >
                <Icon icon="mdi:file-document"width="20"aria-hidden="true"/>
                {preparingResume ? "Preparing Resume..." : "Resume"}
              </button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="card-surface overflow-hidden p-3">
              <div className="relative overflow-hidden rounded-[0.75rem]">
                <img
                  src="/img/me.webp"
                  alt="Portrait of Varoon Kumar"
                  width={760}
                  height={950}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover"
                />
                {CHIPS.map((chip) => (
                  <span
                    key={chip.label}
                    className={`glass-chip chip absolute ${chip.className}`}
                  >
                    <Icon icon={chip.icon} width={16} aria-hidden="true"/>
                    {chip.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
