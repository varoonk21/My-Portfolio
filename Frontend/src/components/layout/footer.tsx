import { useState, useEffect } from "react";
import User from "../../data/user.json";
import { motion, useReducedMotion } from "motion/react";
import { SPRING_HOUSE, CROSS_FADE } from "../../utils/motion";

const LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
];

const SOCIALS = [
  { name: "Email", href: `mailto:${User.contact.email}`, external: false },
  { name: "LinkedIn", href: User.social.linkedin, external: true },
  { name: "WhatsApp", href: User.contact.whatsapp, external: true },
  { name: "GitHub", href: User.social.github.url, external: true },
];

export default function Footer() {
  const [time, setTime] = useState("");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const updateTime = () => {
      const formatter = new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZoneName: "short",
      });
      setTime(formatter.format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const headingClass =
   "text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400";
  const linkClass =
   "pressable-text inline-flex min-h-11 items-center text-[15px] font-medium text-neutral-300 hover:text-white";

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#111111] pt-20 text-white">
      <div className="section-container relative z-10 px-6 md:px-10">
        <motion.div
          initial={{ y: reduceMotion ? 0 : 16, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={reduceMotion ? CROSS_FADE : SPRING_HOUSE}
          className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4"
        >
          <nav aria-label="Footer"className="flex flex-col items-start">
            <h3 className={`${headingClass} mb-3`}>Links</h3>
            {LINKS.map((link) => (
              <a key={link.name} href={link.href} className={linkClass}>
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex flex-col items-start">
            <h3 className={`${headingClass} mb-3`}>Socials</h3>
            {SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                {...(social.external
                  ? { target: "_blank", rel: "noreferrer"}
                  : {})}
                className={linkClass}
              >
                {social.name}
              </a>
            ))}
          </div>

          <div className="flex flex-col items-start">
            <h3 className={`${headingClass} mb-3`}>Local Time</h3>
            <p className="flex min-h-11 items-center whitespace-nowrap text-[15px] font-medium text-neutral-300">
              {time || "Loading..."}
            </p>
          </div>

          <div className="flex flex-col items-start">
            <h3 className={`${headingClass} mb-3`}>Version</h3>
            <p className="flex min-h-11 items-center whitespace-nowrap text-[15px] font-medium text-neutral-300">
              2026 &copy; Edition
            </p>
          </div>
        </motion.div>
      </div>

      {/* Giant wordmark — decorative, fully visible at every width */}
      <motion.div
        initial={{ y: reduceMotion ? 0 : 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={reduceMotion ? CROSS_FADE : SPRING_HOUSE}
        className="relative mt-20 flex w-full select-none flex-col items-center px-4 pb-8"
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400">
          Made with ❤️ and React by
        </p>
        <p
          aria-hidden="true"
          className="cabinet w-full text-center text-[clamp(3.5rem,17.5vw,16rem)] font-bold leading-[0.9] tracking-[-0.03em] text-white"
        >
          VAROON
        </p>
      </motion.div>
    </footer>
  );
}
