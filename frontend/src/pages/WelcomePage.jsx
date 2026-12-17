import { motion } from 'motion/react';
import { MoveRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DECEASED } from '../data/programData';
import ArchPanel from '../components/ArchPanel';
import granPhoto from '../assets/gran.png';

const smoothEase = [0.22, 1, 0.36, 1];

export default function WelcomePage({ onContinue }) {
  const { ui } = useLanguage();

  return (
    <motion.div className="page welcome-page">
      <header className="welcome-header">
        <motion.p
          layoutId="memory-label"
          layout="position"
          transition={{ duration: 0.65, ease: smoothEase }}
          className="welcome-header__subtitle"
        >
          {ui.inLovingMemory}
        </motion.p>

        <motion.h1
          layoutId="deceased-name"
          transition={{ duration: 0.65, ease: smoothEase }}
          className="welcome-header__name"
        >
          Ndondoleni Ndivhuho
          <br />
          Mosehane
        </motion.h1>
      </header>

      <ArchPanel className="welcome-arch">
        <div className="portrait-stage">
          <motion.div
            className="portrait-circle"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.12, ease: smoothEase }}
          />

          <motion.div
            className="portrait-frame"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.2, ease: smoothEase }}
          >
            <img
              src={granPhoto}
              alt={DECEASED.name}
              className="portrait-img"
            />
          </motion.div>
        </div>

        <motion.div
          className="welcome-dates"
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3, ease: smoothEase }}
        >
          <span>{DECEASED.born}</span>
          <span className="gold-diamond" aria-hidden="true" />
          <span>{DECEASED.passed}</span>
        </motion.div>

        <motion.div
          className="welcome-divider"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.35, ease: smoothEase }}
          aria-hidden="true"
        />

        <motion.p
          className="welcome-prompt"
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.42, ease: smoothEase }}
        >
          {ui.continuePrompt}
        </motion.p>

        <motion.div
          className="welcome-actions"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.5 }}
        >
          <button
            type="button"
            className="continue-btn"
            onClick={onContinue}
          >
            <span>{ui.continueBtn}</span>
            <MoveRight size={20} strokeWidth={1.3} />
          </button>
        </motion.div>
      </ArchPanel>
    </motion.div>
  );
}