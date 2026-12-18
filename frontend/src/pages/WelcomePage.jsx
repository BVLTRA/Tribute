import { motion } from 'motion/react';
import { MoveRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DECEASED } from '../data/programData';
import ArchPanel from '../components/ArchPanel';
import granPhoto from '../assets/gran.png';
import { MOVE, fadeProps } from '../motion';
import './WelcomePage.css';

export default function WelcomePage({ onContinue }) {
  const { ui } = useLanguage();

  return (
    <div className="page">
      <header className="welcome-header">
        <motion.p
          layoutId="memory-label"
          layout="position"
          transition={MOVE}
          className="welcome-header__subtitle"
        >
          {ui.inLovingMemory}
        </motion.p>

        <motion.h1
          layoutId="deceased-name"
          transition={MOVE}
          className="welcome-header__name"
        >
          Nndondoleni Ndivhuho
          <br />
          Mosehane
        </motion.h1>
      </header>

      <ArchPanel className="welcome-arch">
        <motion.div className="arch-panel__inner" {...fadeProps}>
          <div className="portrait-stage">
            <div className="portrait-circle" />
            <div className="portrait-frame">
              <img
                src={granPhoto}
                alt={DECEASED.name}
                className="portrait-img"
              />
            </div>
          </div>

          <div className="welcome-dates">
            <span>{DECEASED.born}</span>
            <span className="gold-diamond" aria-hidden="true" />
            <span>{DECEASED.passed}</span>
          </div>

          <div className="welcome-divider" aria-hidden="true" />

          <button
            type="button"
            className="welcome-continue-btn"
            onClick={onContinue}
          >
            <span>{ui.continueBtn}</span>
            <MoveRight size={18} strokeWidth={1.5} />
          </button>
        </motion.div>
      </ArchPanel>
    </div>
  );
}