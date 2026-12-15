
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { SPRING_HOUSE, CROSS_FADE } from "../../utils/motion";
import { Icon } from "@iconify/react";
import User from "../../data/user.json";
import Videos from "../../data/videos.json";

export default function Hero() {
  const [showVideo, setShowVideo] = useState(false);
  const [loadVideo, setLoadVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroInView = useRef(true);
  const reduceMotion = useReducedMotion();

  /* Deferred hero video (Section C): poster + gradient render instantly;
     the video source is attached only after window load + idle, and
     never for reduced-motion (§14: no full-viewport moving
     background), Save-Data, or slow-2g/2g connections. 3g still gets
     it — the compressed file is ~345 kB and loads after first paint. */
  useEffect(() => {
    if (reduceMotion) return;
    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (
      connection?.saveData ||
      connection?.effectiveType === "slow-2g" ||
      connection?.effectiveType === "2g"
    ) {
      return;
    }

    let idleId: number | undefined;
    let timeoutId: number | undefined;
    const schedule = () => {
      if ("requestIdleCallback"in window) {
        idleId = window.requestIdleCallback(() => setLoadVideo(true), {
          timeout: 2000,
        });
      } else {
        timeoutId = globalThis.setTimeout(() => setLoadVideo(true), 800);
      }
    };
    if (document.readyState === "complete") {
      schedule();
    } else {
      window.addEventListener("load", schedule, { once: true });
    }
    return () => {
      window.removeEventListener("load", schedule);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [reduceMotion]);

  /* Play only while the hero is on screen and the tab is visible. */
  useEffect(() => {
    if (!loadVideo) return;
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const syncPlayback = () => {
      if (heroInView.current && !document.hidden) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        heroInView.current = entry?.isIntersecting ?? false;
        syncPlayback();
      },
      { threshold: 0.05 },
    );
    observer.observe(section);
    document.addEventListener("visibilitychange", syncPlayback);
    video.load();
    syncPlayback();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [loadVideo]);

  const scrollToSection = (id: string) => {
    document.querySelector(id)?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const socials = [
    { label: "LinkedIn", href: User.social.linkedin, icon: "mdi:linkedin" },
    { label: "GitHub", href: User.social.github.url, icon: "mdi:github" },
    { label: "WhatsApp", href: User.contact.whatsapp, icon: "mdi:whatsapp" },
  ];

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex h-svh max-h-dvh w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#f7f7f5] via-white to-[#f0f0ee]"
    >
      {/* Instant poster (7.5 kB) over the gradient fallback; the
          deferred video fades in over it once it can play. */}
      <img
        src="/img/hero-poster.webp"
        alt=""
        aria-hidden="true"
        width={1280}
        height={720}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-60"
      />
      {loadVideo && (
        <video
          ref={videoRef}
          loop
          muted
          playsInline
          preload="none"
          poster="/img/hero-poster.webp"
          aria-hidden="true"
          onCanPlay={() => setVideoReady(true)}
          style={{ opacity: videoReady ? 0.6 : 0 }}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]"
        >
          <source src="/video/abstract-glass.webm"type="video/webm"/>
          <source src="/video/abstract-glass.mp4"type="video/mp4"/>
        </video>
      )}
      {/* Soft light wash so display type keeps AA contrast over video. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-white/55 via-white/25 to-white/60"
      />

      {/* Intro video modal — scrim dims to focus (§12); panel enters
          and exits along the same scale/opacity path (§7). */}
      <AnimatePresence>
      {showVideo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={CROSS_FADE}
          onClick={() => setShowVideo(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Intro video"
            initial={{ scale: reduceMotion ? 1 : 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: reduceMotion ? 1 : 0.96, opacity: 0 }}
            transition={reduceMotion ? CROSS_FADE : SPRING_HOUSE}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-[1.5rem] bg-black shadow-[0_24px_64px_-16px_rgb(0_0_0/0.5)]"
          >
            <button
              type="button"
              aria-label="Close video"
              onClick={() => setShowVideo(false)}
              className="icon-btn absolute right-4 top-4 z-10 bg-neutral-800 text-white hover:bg-neutral-700"
            >
              <Icon icon="mdi:close"width="24"aria-hidden="true"/>
            </button>
            {Videos.introVideoUrl ? (
              <div className="relative w-full bg-black"style={{ paddingBottom: "56.25%"}}>
                {/* Embed mounts only after the play button is clicked,
                    so it costs nothing (and logs nothing) on page load. */}
                <iframe
                  title="Varoon Kumar intro video"
                  src={Videos.introVideoUrl}
                  className="absolute inset-0 h-full w-full"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 bg-neutral-950 px-6 text-center">
                <Icon icon="heroicons:video-camera"width="40"aria-hidden="true"className="text-neutral-400"/>
                <p className="cabinet text-xl font-semibold tracking-[-0.02em] text-white">
                  Intro video coming soon
                </p>
                <p className="max-w-sm text-sm leading-relaxed text-neutral-400">
                  I&rsquo;m putting the finishing touches on it — meanwhile,
                  my work below says plenty.
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>

      <img
        src="/img/logo.png"
        alt="VK logo"
        width={56}
        height={56}
        decoding="async"
        className="absolute left-4 top-4 w-14 md:hidden"
      />

      {/* Social rail — glass pill, 44px targets */}
      <div className="glass-chip absolute bottom-24 left-4 z-10 flex flex-col items-center gap-1 rounded-full p-1.5 text-neutral-900 md:bottom-10 md:left-6">
        <button
          type="button"
          aria-label="Play intro video"
          onClick={() => setShowVideo(true)}
          className="icon-btn text-neutral-800 hover:bg-neutral-900/5"
        >
          <Icon icon="mdi:play-circle"width="24"aria-hidden="true"/>
        </button>
        <span aria-hidden="true"className="hidden h-10 w-px bg-neutral-900/15 sm:block"/>
        {socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            aria-label={`Varoon Kumar on ${social.label}`}
            className="icon-btn text-neutral-800 hover:bg-neutral-900/5"
          >
            <Icon icon={social.icon} width="24"aria-hidden="true"/>
          </a>
        ))}
      </div>

      {/* Hero content */}
      <div className="relative z-10 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceMotion ? CROSS_FADE : SPRING_HOUSE}
          className="display-title text-neutral-900"
        >
          Hey, I&rsquo;m Varoon Kumar
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceMotion ? CROSS_FADE : { ...SPRING_HOUSE, delay: 0.06 }}
          className="cabinet mx-auto mt-5 text-xl font-medium tracking-[-0.01em] text-neutral-700 md:text-2xl"
        >
          {User.intro}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceMotion ? CROSS_FADE : { ...SPRING_HOUSE, delay: 0.12 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 min-[480px]:flex-row"
        >
          <a href="#projects"className="btn-primary">
            View Projects
          </a>
          <a href="#contact"className="btn-secondary">
            Get in Touch
          </a>
        </motion.div>
      </div>

      <button
        type="button"
        aria-label="Scroll to About section"
        onClick={() => scrollToSection("#about")}
        className="glass-chip icon-btn absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-neutral-800"
      >
        <Icon icon="mdi:arrow-down"width="20"aria-hidden="true"/>
      </button>

      <p
        aria-hidden="true"
        className="cabinet absolute bottom-10 right-6 z-10 hidden text-[15px] italic text-neutral-700 sm:right-10 sm:block"
      >
        Scroll down
      </p>
    </section>
  );
}
