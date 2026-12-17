import { useLanguage } from '../context/LanguageContext';
import { LANGUAGES, DECEASED } from '../data/programData';

export default function LanguageGate() {
  const { selectLanguage } = useLanguage();

  return (
    <div className="screen gate-screen">
      <div className="gate-card">
        <p className="serif-name">{DECEASED.name}</p>
        <div className="gold-rule short center" />
        <div className="gate-buttons">
          {Object.values(LANGUAGES).map((lang) => (
            <button
              key={lang.code}
              className="gate-btn"
              onClick={() => selectLanguage(lang.code)}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}