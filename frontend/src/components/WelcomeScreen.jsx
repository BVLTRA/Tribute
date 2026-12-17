// src/components/WelcomeScreen.jsx
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DECEASED } from '../data/programData';

export default function WelcomeScreen({ onContinue }) {
  const { ui } = useLanguage();

  return (
    <div className="screen welcome-screen">
      <header className="welcome-header">
        <p className="muted-label">{ui.inLovingMemory}</p>
        <h1 className="serif-name large">{DECEASED.name}</h1>
      </header>

      <div className="arch-card welcome-body">
        <div className="portrait-wrap">
          <div className="portrait-gold-circle" />
          <img src={DECEASED.photoUrl} alt={DECEASED.name} className="portrait-img" />
        </div>

        <div className="dates-row">
          <span>{DECEASED.born}</span>
          <span className="gold-diamond">◆</span>
          <span>{DECEASED.passed}</span>
        </div>

        <div className="gold-rule full" />

        <p className="continue-prompt">{ui.continuePrompt}</p>

        <div className="welcome-actions">
          <button className="continue-btn" onClick={onContinue}>
            <span>{ui.continueBtn}</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}