import { motion } from 'motion/react';
import { MoveRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import ProgramHeader from '../components/ProgramHeader';
import ArchPanel from '../components/ArchPanel';
import GoldDivider from '../components/GoldDivider';
import translateSvg from '../assets/translate.svg';
import { fadeProps } from '../motion';
import './PartPage.css';

export default function PartPage({
  activeService,
  onSelectService,
  onOpenObituary,
  onOpenThankYou,
}) {
  const { language, ui, toggleLanguage } = useLanguage();

  const translateButton = (
    <button
      type="button"
      className="translate-btn"
      onClick={toggleLanguage}
      aria-label="Toggle language"
    >
      <img src={translateSvg} alt="" className="translate-btn__icon" />
    </button>
  );

  return (
    <div className="page">
      <ProgramHeader
        subtitle={ui.funeralOf}
        firstNames="Ndondoleni Ndivhuho"
        surname="Mosehane"
        rightSlot={translateButton}
      />

      <ArchPanel padded>
        <motion.div key={language} className="arch-panel__inner" {...fadeProps}>
          <h1 className="arch-heading">{ui.selectService}</h1>

          <GoldDivider align="center" width={48} />

          <div className="part-options" role="group" aria-label={ui.selectService}>
            <button
              type="button"
              className="part-option-btn"
              onClick={() => onSelectService('home')}
            >
              <span className="part-option-kicker">
                {ui.part1Label}
                {activeService === 'home' && <span className="live-dot" />}
              </span>
              <span className="part-option-title">{ui.part1Title}</span>
            </button>

            <button
              type="button"
              className="part-option-btn"
              onClick={() => onSelectService('graveside')}
            >
              <span className="part-option-kicker">
                {ui.part2Label}
                {activeService === 'graveside' && <span className="live-dot" />}
              </span>
              <span className="part-option-title">{ui.part2Title}</span>
            </button>
          </div>

          <div className="part-secondary-actions">
            <button
              type="button"
              className="obituary-btn"
              onClick={onOpenObituary}
            >
              <span>{ui.obituaryBtn}</span>
              <MoveRight size={17} strokeWidth={1.4} />
            </button>

            <button
              type="button"
              className="obituary-btn"
              onClick={onOpenThankYou}
            >
              <span>{ui.thankYouBtn}</span>
              <MoveRight size={17} strokeWidth={1.4} />
            </button>
          </div>
        </motion.div>
      </ArchPanel>
    </div>
  );
}