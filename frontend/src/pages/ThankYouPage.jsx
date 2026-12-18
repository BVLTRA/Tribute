import { motion } from 'motion/react';
import { MoveLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { THANK_YOU } from '../data/thankYouData';
import translateSvg from '../assets/translate.svg';
import { fadeProps } from '../motion';
import './ObituaryPage.css';

export default function ThankYouPage({ onBack }) {
  const { language, ui, toggleLanguage } = useLanguage();
  const content = THANK_YOU[language] || THANK_YOU.en;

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
          viewBox="0 0 56 52"
          fill="none"
          className="obituary-icon"
          aria-hidden="true"
        >
          <path
            d="M28 46.5C28 46.5 6 33.4 6 17.5C6 10.6 11.4 5.5 18 5.5C22.4 5.5 26 7.9 28 11.4C30 7.9 33.6 5.5 38 5.5C44.6 5.5 50 10.6 50 17.5C50 33.4 28 46.5 28 46.5Z"
            stroke="var(--gold)"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="28"
            y="20"
            width="6.5"
            height="6.5"
            transform="rotate(45 28 20)"
            fill="var(--gold)"
          />
        </svg>

        <motion.article key={language} className="obituary-body" {...fadeProps}>
          <header className="obituary-header">
            <h1 className="obituary-title">{ui.thankYouHeading}</h1>
            <div className="obituary-rule" aria-hidden="true" />
            <p className="obituary-byline">
              <span className="obituary-byline__name">{ui.thankYouByline}</span>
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