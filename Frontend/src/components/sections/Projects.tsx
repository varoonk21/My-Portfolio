import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { SPRING_SNAPPY, CROSS_FADE } from "../../utils/motion";
import WebProjects from "../projects/WebProjects";
import DriveProjects from "../projects/DriveProjects";
type MainTab = "web" | "video";

const MAIN_TABS: { id: MainTab; label: string }[] = [
  { id: "web", label: "Web" },
  { id: "video", label: "Video" },
];

const TAB_DESCRIPTIONS: Record<MainTab, { heading: string; sub: string }> = {
  web: {
    heading: "Featured Projects",
    sub: "A showcase of my recent web projects, personal work, and open-source contributions.",
  },
  video: {
    heading: "Video Portfolio",
    sub: "A showcase of my recent freelance video editing work and personal projects.",
  },
};

export default function Projects() {
  const [activeTab, setActiveTab] = useState<MainTab>("web");
  const reduceMotion = useReducedMotion();

  // Drive videos fetch lazily when the Video tab opens (DriveProjects),
  // so the backend is never called — and never errors — on page load.
  return (
    <section id="projects"className="section-shell section-alt text-neutral-800">
      <div className="section-container">
        <AnimatePresence mode="popLayout"initial={false}>
          <motion.div
            key={activeTab + "-header"}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
            transition={reduceMotion ? CROSS_FADE : SPRING_SNAPPY}
            className="mb-12"
          >
            <p className="section-eyebrow">Selected Work</p>
            <h2 className="section-title mt-3">
              {TAB_DESCRIPTIONS[activeTab].heading}
            </h2>
            <p className="section-subtitle mt-4">
              {TAB_DESCRIPTIONS[activeTab].sub}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Main tab bar */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="mb-8 flex items-end gap-2 border-b border-black/10"
        >
          {MAIN_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`projects-tab-${tab.id}`}
              aria-selected={activeTab === tab.id}
              aria-controls={`projects-panel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`pressable relative inline-flex min-h-11 items-center px-4 pb-3 pt-2 text-[15px] font-semibold tracking-[-0.01em] ${
                activeTab === tab.id
                  ? "text-neutral-900"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.span
                  layoutId="active-tab-underline"
                  className="absolute inset-x-3 bottom-0 h-[2.5px] rounded-full bg-neutral-900"
                  transition={reduceMotion ? CROSS_FADE : SPRING_SNAPPY}
                />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="popLayout"initial={false}>
          <motion.div
            key={activeTab}
            role="tabpanel"
            id={`projects-panel-${activeTab}`}
            aria-labelledby={`projects-tab-${activeTab}`}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
            transition={reduceMotion ? CROSS_FADE : SPRING_SNAPPY}
          >
            {activeTab === "web" && <WebProjects />}
            {activeTab === "video" && <DriveProjects />}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
