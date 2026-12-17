export const MOVE = {
  type: 'tween',
  duration: 0.4,
  ease: [0.4, 0, 0.2, 1],
};

export const fadeProps = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { type: 'tween', duration: 0.25, ease: 'easeOut' },
};