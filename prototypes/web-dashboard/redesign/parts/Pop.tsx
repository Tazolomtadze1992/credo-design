'use client';

import { AnimatePresence, motion, useIsPresent, useReducedMotion, type HTMLMotionProps } from 'motion/react';
import { ENTER, EXIT, OUT } from './motion';

/* It is solid after 100ms and still growing until 200: a slower fade would show the page's text through the card's own.
   It leaves the way it came, shorter and quicker. Pressed again on its way out, it turns around from where it is. */
const grow = {
  shut: (up: boolean) => ({ opacity: 0, scale: 0.96, y: up ? 6 : -6 }),
  open: { opacity: 1, scale: 1, y: 0, transition: { duration: ENTER, ease: OUT, opacity: { duration: 0.1, ease: OUT } } },
  gone: (up: boolean) => ({ opacity: 0, scale: 0.98, y: up ? 2 : -2, transition: { duration: EXIT, ease: OUT } }),
};
/** Less motion: it only fades. */
const fade = {
  shut: { opacity: 0 },
  open: { opacity: 1, transition: { duration: 0.1 } },
  gone: { opacity: 0, transition: { duration: 0.1 } },
};

/** `up`: it opens over the button, because there is no room under it. */
type CardProps = HTMLMotionProps<'div'> & { up?: boolean };

function Card({ className = '', up = false, ...props }: CardProps) {
  const still = useReducedMotion();
  const here = useIsPresent();
  return <motion.div {...props} className={`rd-pop ${className}`} data-up={up || undefined} inert={!here} custom={up} variants={still ? fade : grow} initial="shut" animate="open" exit="gone" />;
}

/** The floating card under a pill or a tile. It grows out of what opened it (--from in the styles). */
export function Pop({ open, ...props }: CardProps & { open: boolean }) {
  return <AnimatePresence>{open ? <Card key="card" {...props} /> : null}</AnimatePresence>;
}
