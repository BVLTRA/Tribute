import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { LANGUAGES } from '../data/programData';
import ProgramHeader from '../components/ProgramHeader';
import ArchPanel from '../components/ArchPanel';
import GoldDivider from '../components/GoldDivider';

export default function SelectLanguagePage() {
  const { selectLanguage } = useLanguage();

  return (
    <motion.div className="page select-lang-page">
      <ProgramHeader
        subtitle="In Loving Memory of"
        firstNames="Ndondoleni Ndivhuho"
        surname="Mosehane"
      />

      <ArchPanel className="select-lang-panel">
        <motion.div
          className="select-lang-content"
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.22 }}
        >
          <h1 className="arch-heading">Language (Luambo)</h1>

          <GoldDivider align="center" width={48} />

          <div className="lang-options" role="group" aria-label="Select language">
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
    </motion.div>
  );
}