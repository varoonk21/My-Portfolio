import { Suspense, lazy, useEffect } from "react";
import Navbar from "../components/layout/Navbar.tsx";
import Home from "../components/sections/Home.tsx";
import About from "../components/sections/About.tsx";
import "./global.css";

/* Below-fold sections are code-split (Section C): the initial bundle
   carries only nav + hero + about. Placeholders keep each section's
   id, surface colour, and approximate height so anchor navigation
   (#projects, #contact, …) lands correctly before chunks arrive and
   layout shift stays minimal when they do. */
const loadSkills = () => import("../components/sections/Skills.tsx");
const loadProjects = () => import("../components/sections/Projects.tsx");
const loadExperience = () => import("../components/sections/Experience.tsx");
const loadAchievements = () =>
  import("../components/sections/Achievements.tsx");
const loadContact = () => import("../components/sections/Contact.tsx");
const loadFooter = () => import("../components/layout/footer.tsx");

const Skills = lazy(loadSkills);
const Projects = lazy(loadProjects);
const Experience = lazy(loadExperience);
const Achievements = lazy(loadAchievements);
const Contact = lazy(loadContact);
const Footer = lazy(loadFooter);

const SECTION_LOADERS = [
  loadSkills,
  loadProjects,
  loadExperience,
  loadAchievements,
  loadContact,
  loadFooter,
];

function SectionFallback({
  id,
  alt = false,
  minHeight,
}: {
  id?: string;
  alt?: boolean;
  minHeight: string;
}) {
  return (
    <section
      id={id}
      aria-hidden="true"
      className={`section-shell ${alt ? "section-alt" : "bg-white"}`}
      style={{ minHeight }}
    />
  );
}

function App() {
  /* Warm the section chunks once the page is idle (or on first
     scroll, whichever comes first) so anchor jumps and scrolling
     never wait on a chunk — without putting them on the
     initial-load path. */
  useEffect(() => {
    let done = false;
    const preload = () => {
      if (done) return;
      done = true;
      SECTION_LOADERS.forEach((load) => {
        load().catch(() => {});
      });
    };
    let idleId: number | undefined;
    let timeoutId: number | undefined;
    const schedule = () => {
      if ("requestIdleCallback"in window) {
        idleId = window.requestIdleCallback(preload, { timeout: 4000 });
      } else {
        timeoutId = globalThis.setTimeout(preload, 2500);
      }
    };
    if (document.readyState === "complete") {
      schedule();
    } else {
      window.addEventListener("load", schedule, { once: true });
    }
    window.addEventListener("scroll", preload, { once: true, passive: true });
    return () => {
      window.removeEventListener("load", schedule);
      window.removeEventListener("scroll", preload);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Suspense
        fallback={<SectionFallback id="skills"minHeight="42rem"/>}
      >
        <Skills />
      </Suspense>
      <Suspense
        fallback={<SectionFallback id="projects"alt minHeight="64rem"/>}
      >
        <Projects />
      </Suspense>
      <Suspense
        fallback={<SectionFallback id="experience"minHeight="68rem"/>}
      >
        <Experience />
      </Suspense>
      <Suspense
        fallback={
          <SectionFallback id="achievements"alt minHeight="56rem"/>
        }
      >
        <Achievements />
      </Suspense>
      <Suspense
        fallback={<SectionFallback id="contact"minHeight="72rem"/>}
      >
        <Contact />
      </Suspense>
      <Suspense
        fallback={
          <div
            aria-hidden="true"
            className="bg-[#111111]"
            style={{ minHeight: "36rem"}}
          />
        }
      >
        <Footer />
      </Suspense>
    </>
  );
}

export default App;
