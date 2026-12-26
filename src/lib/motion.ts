export const EASE_CALM = [0.22, 1, 0.36, 1] as const;

export const REVEAL_VARIANTS = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_CALM },
  },
};
