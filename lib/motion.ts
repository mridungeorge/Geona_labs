export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const DUR = {
  reveal: 0.85,
  header: 0.7,
  cta: 0.6,
} as const;

export const revealVariants = {
  hidden: { opacity: 0, y: 22, scale: 0.98, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
};

export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.85, ease: EASE, delay },
});

export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
