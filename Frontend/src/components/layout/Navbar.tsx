import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { SPRING_HOUSE, CROSS_FADE } from "../../utils/motion";
import { Icon } from "@iconify/react";

const LINKS = [
  { name: "Home", href: "#home", id: "home" },
  { name: "About", href: "#about", id: "about" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Projects", href: "#projects", id: "projects" },
  { name: "Experience", href: "#experience", id: "experience" },
  { name: "Achievements", href: "#achievements", id: "achievements" },
  { name: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setHidden(currentScrollY > lastScrollY && currentScrollY > 150);
      setScrolled(currentScrollY > 24);
      lastScrollY = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Active-section indication: the section crossing the viewport
     centre band owns the highlight. */
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const linkClass = (id: string) =>
    `pressable inline-flex min-h-11 items-center rounded-full px-3 lg:px-3.5 text-[13px] lg:text-sm font-semibold tracking-[-0.01em] whitespace-nowrap ${
      activeId === id
        ? "bg-neutral-900 text-white"
        : "text-neutral-700 hover:bg-neutral-900/5 hover:text-neutral-900"
    }`;

  return (
    <>
      {/* Desktop navbar — floating glass pill */}
      <motion.div
        variants={{ visible: { y: 0 }, hidden: { y: -110 } }}
        animate={hidden && !reduceMotion ? "hidden" : "visible"}
        transition={reduceMotion ? CROSS_FADE : SPRING_HOUSE}
        className="hidden md:flex fixed top-4 left-0 right-0 z-50 justify-center px-4 pointer-events-none"
      >
        <nav
          aria-label="Primary"
          className={`glass ${scrolled ? "glass-strong" : ""} pointer-events-auto relative flex items-center gap-1 rounded-full py-2 pl-5 pr-2 w-full max-w-4xl transition-[background-color,box-shadow] [transition-duration:var(--duration-base)]`}
        >
          <a
            href="#home"
            aria-label="Varoon Kumar — home"
            className="cabinet pressable-text inline-flex min-h-11 items-center pr-2 text-lg font-bold tracking-[0.18em] text-neutral-900"
          >
            VK
          </a>
          <span aria-hidden="true"className="h-6 w-px bg-neutral-900/10"/>
          <ul className="flex flex-1 items-center justify-center gap-0.5 lg:gap-1">
            {LINKS.filter((link) => link.name !== "Contact").map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  aria-current={activeId === link.id ? "true" : undefined}
                  className={linkClass(link.id)}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            aria-current={activeId === "contact" ? "true" : undefined}
            className="btn-primary min-h-11 px-5 py-2 text-sm"
          >
            Contact
          </a>
        </nav>
      </motion.div>

      {/* Mobile menu — sheet materializes from its trigger (§7/§12):
          same top-right origin and path in and out, critically-damped
          spring, transform/opacity only (§11). */}
      <div className="md:hidden fixed right-4 top-4 z-[60]">
        <AnimatePresence initial={false}>
          {!isOpen ? (
            <motion.button
              key="menu-btn"
              type="button"
              aria-label="Open menu"
              aria-expanded={false}
              aria-controls="mobile-menu"
              initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.9 }}
              transition={reduceMotion ? CROSS_FADE : SPRING_HOUSE}
              style={{ transformOrigin: "top right"}}
              onClick={() => setIsOpen(true)}
              className="glass glass-chip pressable flex h-14 w-14 items-center justify-center rounded-[1.25rem] text-neutral-900"
            >
              <Icon icon="mdi:menu"width={24} aria-hidden="true"/>
            </motion.button>
          ) : (
            <motion.div
              key="menu-content"
              initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.92 }}
              transition={reduceMotion ? CROSS_FADE : SPRING_HOUSE}
              id="mobile-menu"
              style={{ transformOrigin: "top right"}}
              className="glass glass-strong w-[calc(100vw-2rem)] overflow-hidden rounded-[1.5rem] p-4 text-neutral-900"
            >
              <div className="mb-1 flex items-center justify-between pl-3">
                <span className="cabinet text-base font-bold tracking-[0.18em]">VK</span>
                <button
                  type="button"
                  aria-label="Close menu"
                  aria-expanded={true}
                  aria-controls="mobile-menu"
                  onClick={() => setIsOpen(false)}
                  className="icon-btn text-neutral-900 hover:bg-neutral-900/5"
                >
                  <Icon icon="mdi:close"width={24} aria-hidden="true"/>
                </button>
              </div>
              <nav aria-label="Mobile"className="flex flex-col">
                {LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    aria-current={activeId === link.id ? "true" : undefined}
                    className={`cabinet pressable flex min-h-12 items-center justify-between rounded-[1rem] px-3 text-lg font-semibold tracking-[-0.02em] ${
                      activeId === link.id
                        ? "bg-neutral-900 text-white"
                        : "text-neutral-900 hover:bg-neutral-900/5"
                    }`}
                  >
                    <span>{link.name}</span>
                    <span aria-hidden="true"className="text-xl opacity-40">
                      +
                    </span>
                  </a>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
