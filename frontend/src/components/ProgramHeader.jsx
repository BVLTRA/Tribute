import { motion } from 'motion/react';
import eventProgramSvg from '../assets/event-program.svg';
import GoldDivider from './GoldDivider';
import { MOVE, fadeProps } from '../motion';
import './ProgramHeader.css';

export default function ProgramHeader({
  subtitle = 'In Loving Memory of',
  firstNames = 'Ndondoleni Ndivhuho',
  surname = 'Mosehane',
  rightSlot = null,
}) {
  return (
    <header className="program-header">
      <motion.div {...fadeProps}>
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
        transition={MOVE}
        className="program-header__subtitle"
      >
        {subtitle}
      </motion.p>

      <motion.p
        layoutId="deceased-name"
        transition={MOVE}
        className="program-header__name"
      >
        {firstNames}
        <br />
        {surname}
      </motion.p>
    </header>
  );
}