import { motion } from 'motion/react';
import { MOVE } from '../motion';
import './ArchPanel.css';

export default function ArchPanel({ children, padded = false, className = '' }) {
  return (
    <motion.section
      layoutId="arch-panel"
      layout="position"
      transition={MOVE}
      className={`arch-panel ${padded ? 'arch-panel--padded' : ''} ${className}`.trim()}
    >
      {children}
    </motion.section>
  );
}