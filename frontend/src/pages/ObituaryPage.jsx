import { motion } from 'motion/react';
import { MoveLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DECEASED } from '../data/programData';
import { OBITUARY } from '../data/obituaryData';
import translateSvg from '../assets/translate.svg';
import { fadeProps } from '../motion';
import './ObituaryPage.css';

export default function ObituaryPage({ onBack }) {
  const { language, ui, toggleLanguage } = useLanguage();
  const content = OBITUARY[language] || OBITUARY.en;

  const hasClosing = content.paragraphs.length > 1;
  const bodyParagraphs = hasClosing
    ? content.paragraphs.slice(0, -1)
    : content.paragraphs;
  const closingLine = hasClosing
    ? content.paragraphs[content.paragraphs.length - 1]
    : null;

  return (
    <div className="page obituary-page">
      <motion.div className="program-top-bar" {...fadeProps}>
        <button type="button" className="back-btn" onClick={onBack}>
          <MoveLeft className="back-btn__arrow" size={20} strokeWidth={1.3} />
          <span className="back-btn__label">{ui.backBtn}</span>
        </button>

        <button
          type="button"
          className="translate-btn"
          onClick={toggleLanguage}
          aria-label="Toggle language"
        >
          <img src={translateSvg} alt="" className="translate-btn__icon" />
        </button>
      </motion.div>

      <motion.section className="obituary-gable" {...fadeProps}>
        <svg
          viewBox="0 0 48 66"
          fill="none"
          className="obituary-icon"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="12"
            r="7.5"
            stroke="var(--gold)"
            strokeWidth="4"
          />
          <path
            d="M10 60V41C10 33.27 16.27 27 24 27C31.73 27 38 33.27 38 41V60"
            stroke="var(--gold)"
            strokeWidth="4"
            strokeLinecap="square"
          />
          <path
            d="M24 37V58M17.5 44.5H30.5"
            stroke="var(--gold)"
            strokeWidth="3.8"
            strokeLinecap="square"
          />
        </svg>

        <motion.article key={language} className="obituary-body" {...fadeProps}>
          <header className="obituary-header">
            <h1 className="obituary-title">{ui.obituaryHeading}</h1>
            <div className="obituary-rule" aria-hidden="true" />
            <p className="obituary-byline">
              <span className="obituary-byline__label">{ui.inLovingMemory}</span>{' '}
              <span className="obituary-byline__name">{DECEASED.name}</span>
            </p>
          </header>

          <div className="obituary-text">
            {bodyParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {closingLine && (
            <div className="obituary-closing">
              <span className="obituary-closing__diamond" aria-hidden="true" />
              <p className="obituary-closing__text">{closingLine}</p>
            </div>
          )}
        </motion.article>
      </motion.section>
    </div>
  );
}