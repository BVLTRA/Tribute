import { motion } from 'motion/react';
import eventProgramSvg from '../assets/event-program.svg';
import GoldDivider from './GoldDivider';

export default function ProgramHeader({
  subtitle = 'In Loving Memory of',
  firstNames = 'Ndondoleni Ndivhuho',
  surname = 'Mosehane',
  rightSlot = null,
}) {
  return (
    <header className="program-header">
      <motion.div
        exit={{ opacity: 0, y: -14 }}
        transition={{ duration: 0.25 }}
      >
        <div className="program-header__top">
          <img
            src={eventProgramSvg}
            alt="Event Program"
            className="program-header__svg"
          />
          {rightSlot && <div className="program-header__action">{rightSlot}</div>}
        </div>

        <GoldDivider align="left" width={36} />
      </motion.div>

      <motion.p
        layoutId="memory-label"
        layout="position"
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="program-header__subtitle"
      >
        {subtitle}
      </motion.p>

      <motion.p
        layoutId="deceased-name"
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="program-header__name"
      >
        {firstNames}
        <br />
        {surname}
      </motion.p>
    </header>
  );
}