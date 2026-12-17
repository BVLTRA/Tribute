import { Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DECEASED } from '../data/programData';
import Footer from './Footer';

export default function PartScreen({ activeService, onSelectService }) {
  const { ui, toggleLanguage } = useLanguage();

  return (
    <div className="screen part-screen">
      <div className="part-top">
        <div className="part-header-row">
          <h1 className="editorial-title">
            {ui.eventProgramLine1}
            <br />
            {ui.eventProgramLine2}
          </h1>

          <button
            className="lang-icon-btn"
            onClick={toggleLanguage}
            aria-label="Toggle language"
          >
            <Languages size={24} />
          </button>
        </div>

        <div className="gold-rule short" />

        <p className="muted-label">{ui.funeralOf}</p>
        <p className="serif-name">{DECEASED.name}</p>
      </div>

      <div className="arch-card">
        <h2 className="serif-section-title">{ui.selectService}</h2>
        <div className="gold-rule short center" />

        <div className="part-buttons">
          <button
            className="part-btn"
            onClick={() => onSelectService('church')}
          >
            <span className="part-kicker">
              {ui.part1Label}
              {activeService === 'church' && <span className="live-dot" />}
            </span>
            <span className="part-name">{ui.part1Title}</span>
          </button>

          <button
            className="part-btn"
            onClick={() => onSelectService('graveside')}
          >
            <span className="part-kicker">
              {ui.part2Label}
              {activeService === 'graveside' && <span className="live-dot" />}
            </span>
            <span className="part-name">{ui.part2Title}</span>
          </button>
        </div>

        <Footer />
      </div>
    </div>
  );
}