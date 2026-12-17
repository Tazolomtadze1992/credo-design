/** Desk's motion, in one place: docs/desk-motion-plan.md. */

/** Whatever enters, leaves or answers a press. The same curve is --rd-out in base.css. */
export const OUT = [0.23, 1, 0.32, 1] as const;

/** Seconds. Leaving is always quicker than entering. */
export const ENTER = 0.2;
export const EXIT = 0.12;
/** The soft spring of --rd-spring in base.css, for what is drawn by hand frame by frame. */
const SPRING = [0, 0.025, 0.075, 0.143, 0.221, 0.304, 0.387, 0.468, 0.544, 0.615, 0.679, 0.736, 0.786, 0.829, 0.867, 0.898, 0.924, 0.945, 0.963, 0.976, 0.987, 0.996, 1.002, 1.006, 1.009, 1.01, 1.011, 1.012, 1.011, 1.011, 1.01, 1.009, 1.008, 1.007, 1.006, 1.005, 1.005, 1.004, 1.003, 1.003, 1];
export const spring = (share: number) => {
  const at = Math.min(Math.max(share, 0), 1) * (SPRING.length - 1);
  const step = Math.min(Math.floor(at), SPRING.length - 2);
  return SPRING[step] + (SPRING[step + 1] - SPRING[step]) * (at - step);
};
/** The chart's line turning into another stretch of time. */
export const MORPH = 0.62;

/** A card that takes the size of what is in it: on the same curve as that, so the two are one move. */
export const RESIZE = 0.24;
