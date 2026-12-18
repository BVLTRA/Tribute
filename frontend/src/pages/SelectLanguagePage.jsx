import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { LANGUAGES } from '../data/programData';
import ProgramHeader from '../components/ProgramHeader';
import ArchPanel from '../components/ArchPanel';
import GoldDivider from '../components/GoldDivider';
import { fadeProps } from '../motion';
import './SelectLanguagePage.css';

const PROMPTS = ['Select a language', 'Nangani luambo'];

export default function SelectLanguagePage() {
  const { selectLanguage } = useLanguage();
  const [promptIndex, setPromptIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPromptIndex((prev) => (prev + 1) % PROMPTS.length);
    }, 4400);

    return () => clearInterval(id);
  }, []);

  return (
    <div className="page">
      <ProgramHeader
        subtitle="In Loving Memory of"
        firstNames="Nndondoleni Ndivhuho"
        surname="Mosehane"
      />

      <ArchPanel padded>
        <motion.div className="arch-panel__inner" {...fadeProps}>
          <div className="lang-heading-slot">
            <AnimatePresence mode="wait">
              <motion.h1
                key={PROMPTS[promptIndex]}
                className="arch-heading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
              >
                {PROMPTS[promptIndex]}
              </motion.h1>
            </AnimatePresence>
          </div>

          <GoldDivider align="center" width={48} />

          <div className="lang-options" role="group" aria-label="Select a language">
            {Object.values(LANGUAGES).map((lang) => (
              <button
                key={lang.code}
                type="button"
                className="lang-option-btn"
                onClick={() => selectLanguage(lang.code)}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </motion.div>
      </ArchPanel>
    </div>
  );
}