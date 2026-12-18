import { MoveLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { OBITUARY } from '../data/obituaryData';
import translateSvg from '../assets/translate.svg';

export default function ObituaryPage({ onBack }) {
  const { language, ui, toggleLanguage } = useLanguage();
  const content = OBITUARY[language] || OBITUARY.en;

  return (
    <div className="page" style={{ padding: '6cqw' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8cqw' }}>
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
      </div>

      <h1 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, marginBottom: '5cqw' }}>
        {content.title}
      </h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4cqw', lineHeight: 1.6 }}>
        {content.paragraphs.map((text, index) => (
          <p key={index}>{text}</p>
        ))}
      </div>
    </div>
  );
}