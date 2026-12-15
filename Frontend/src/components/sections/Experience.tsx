
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { SPRING_HOUSE, CROSS_FADE } from "../../utils/motion";
import { useRef } from "react";
import experiencesData from "../../data/experiences.json";

interface ExperienceItem {
  id: string | number;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  location: string;
  isCurrentRole?: boolean;
  bullets: string[];
  skills: string[];
}

const experiences = experiencesData as ExperienceItem[];

function formatDate(dateStr: string) {
  if (!dateStr || dateStr.toLowerCase() === "present") return "Present";
  const [year, month] = dateStr.split("-");
  const d = new Date(Number(year), Number(month) - 1);
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric"});
}

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const lineScale = useTransform(scrollYProgress, [0.15, 0.9], [0, 1]);
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="section-shell relative overflow-hidden bg-white"
    >
      <div className="section-container relative">
        <div className="relative z-20 mb-12 flex flex-col items-center text-center">
          <p className="section-eyebrow">Career Journey</p>
          <h2 className="section-title mt-3">Experience</h2>
          <p className="section-subtitle mt-4">
            A timeline of my professional journey.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative pt-4">
          <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-4 bottom-0 w-0.5 bg-neutral-200 z-0"/>

          <motion.div
            style={{ scaleY: reduceMotion ? 1 : lineScale }}
            className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-4 bottom-0 w-0.5 bg-neutral-500 origin-top z-0"
          />

          <div className="relative z-10 space-y-8 md:space-y-6">
            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={reduceMotion ? CROSS_FADE : SPRING_HOUSE}
                  className={`relative flex w-full items-start ${isLeft ? "md:justify-start" : "md:justify-end"}`}
                >
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-7 w-3.5 h-3.5 md:w-4 md:h-4 rounded-full bg-neutral-800 border-[3px] md:border-4 border-white shadow-md z-20 box-content"/>

                  {/* Card Container */}
                  <div
                    className={`w-full md:w-1/2 pl-14 sm:pl-16 md:pl-0 pt-0 ${isLeft ? "md:pr-10 lg:pr-14" : "md:pl-10 lg:pl-14"}`}
                  >
                    <article className="card-surface card-hover group relative p-6 sm:p-7">
                      <div
                        className={`hidden md:block absolute top-10 w-10 lg:w-14 h-0.5 bg-neutral-200 group-hover:bg-neutral-300 transition-colors duration-200 z-0 ${isLeft ? "right-0 translate-x-full" : "left-0 -translate-x-full"}`}
                      />

                      {/* Content */}
                      <div className="relative z-10 flex flex-row xl:items-start justify-between gap-3 mb-2">
                        <h3 className="card-title sm:text-2xl">{exp.company}</h3>
                        {exp.isCurrentRole && (
                          <span className="chip-solid w-fit shrink-0 text-[11px]">
                            <span aria-hidden="true"className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                            Current Role
                          </span>
                        )}
                      </div>

                      <p className="mb-3 text-[15px] font-semibold text-neutral-700 sm:text-base">
                        {exp.position}
                      </p>

                      <div className="meta-label flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                        <span>
                          {formatDate(exp.startDate)} — {formatDate(exp.endDate)}
                        </span>
                        {exp.location && (
                          <>
                            <span aria-hidden="true"className="hidden sm:inline text-neutral-400">•</span>
                            <span>{exp.location}</span>
                          </>
                        )}
                      </div>

                      <div aria-hidden="true"className="my-5 h-px w-full bg-black/[0.06]"/>

                      <ul className="space-y-3 text-[15px] text-neutral-700">
                        {exp.bullets.map((bullet, i) => (
                          <li key={i} className="flex gap-3 items-start relative">
                            <span aria-hidden="true"className="mt-[9px] h-1.5 min-w-1.5 rounded-full bg-neutral-400 transition-colors group-hover:bg-neutral-900"></span>
                            <span className="leading-relaxed">{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {exp.skills.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-6">
                        {exp.skills.map((skill) => (
                          <span key={skill} className="chip-solid">
                            {skill}
                          </span>
                        ))}
                      </div>
                      )}
                    </article>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* END DOT */}
          <div className="relative z-10 mt-6 h-20 w-full md:h-24">
            <div className="absolute left-6 md:left-1/2 -bottom-4 -translate-x-1/2 w-3 h-3 md:w-3.5 md:h-3.5 rounded-full border-4 border-white bg-neutral-800 z-10 box-content -mt-0.5"></div>
            <p className="meta-label absolute left-14 sm:left-16 md:left-1/2 md:-translate-x-1/2 -bottom-4 sm:-bottom-10 whitespace-nowrap">
              The Journey Continues…
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
