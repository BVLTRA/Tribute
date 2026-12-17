import { motion } from 'motion/react';

export default function ArchPanel({ children, className = '' }) {
  return (
    <motion.section
      layoutId="arch-panel"
      layout="position"
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`arch-panel ${className}`}
    >
      {children}
    </motion.section>
  );
}