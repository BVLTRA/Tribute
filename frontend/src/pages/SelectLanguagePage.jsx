import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { LANGUAGES } from '../data/programData';
import ProgramHeader from '../components/ProgramHeader';
import ArchPanel from '../components/ArchPanel';
import GoldDivider from '../components/GoldDivider';
import { fadeProps } from '../motion';
import './SelectLanguagePage.css';

export default function SelectLanguagePage() {
  const { selectLanguage } = useLanguage();

  return (
    <div className="page">
      <ProgramHeader
        subtitle="In Loving Memory of"
        firstNames="Ndondoleni Ndivhuho"
        surname="Mosehane"
      />

      <ArchPanel padded>
        <motion.div className="arch-panel__inner" {...fadeProps}>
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
    </div>
  );
}