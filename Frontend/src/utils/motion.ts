import type { Transition } from "motion/react";

/* House motion tokens (apple-design skill §3/§4).
   Springs are critically damped (bounce 0) everywhere: nothing on this
   page carries flick/drag momentum, so nothing earns overshoot.
   Response maps to the spring `duration` parameter. */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Default UI spring — nav, menu sheet, modal, reveals. Response 0.4s. */
export const SPRING_HOUSE: Transition = {
  type: "spring",
  bounce: 0,
  duration: 0.4,
};

/** Snappier spring — tab underline, panel swaps. Response 0.3s. */
export const SPRING_SNAPPY: Transition = {
  type: "spring",
  bounce: 0,
  duration: 0.3,
};

/** Reduced-motion equivalent: short opacity cross-fade, no travel (§14). */
export const CROSS_FADE: Transition = { duration: 0.2, ease: "easeOut"};
