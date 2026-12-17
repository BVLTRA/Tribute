import { ArrowLeft, Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SERVICES } from '../data/programData';
import Footer from './Footer';

export default function ProgramScreen({
  serviceKey, // 'church' | 'graveside'
  activeEventId,
  isAdmin,
  onSelectLive,
  onBack,
}) {
  const { t, ui, toggleLanguage } = useLanguage();
  const events = SERVICES[serviceKey] || [];
  const serviceTitle =
    serviceKey === 'church' ? ui.churchHeading : ui.gravesideHeading;

  return (
    <div className="screen program-screen">
      <div className="top-bar">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={16} />
          <span>{ui.backBtn}</span>
        </button>

        <button
          className="lang-icon-btn"
          onClick={toggleLanguage}
          aria-label="Toggle language"
        >
          <Languages size={20} />
        </button>
      </div>

      <div className="gable-card">
        <div className="service-icon" aria-hidden="true">
          {serviceKey === 'church' ? (
            /* Cross icon matching mockup */
            <svg width="36" height="48" viewBox="0 0 36 48" fill="none">
              <path
                d="M18 4V44M8 15H28"
                stroke="var(--gold)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            /* Arch + cross icon matching mockup */
            <svg width="36" height="48" viewBox="0 0 36 48" fill="none">
              <path
                d="M6 44V18C6 11.373 11.373 6 18 6C24.627 6 30 11.373 30 18V44"
                stroke="var(--gold)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M18 16V38M12 23H24"
                stroke="var(--gold)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          )}
        </div>

        <header className="service-header">
          <h1 className="serif-title">
            {ui.serviceHeading}:
            <span className="gold-subtitle">{serviceTitle}</span>
          </h1>
          {isAdmin && (
            <p className="admin-hint">Live control active — tap an event</p>
          )}
        </header>

        <ul className="timeline">
          {events.map((event) => {
            const isActive = event.id === activeEventId;
            return (
              <li
                key={event.id}
                className={`timeline-item ${isActive ? 'is-active' : ''} ${
                  isAdmin ? 'is-clickable' : ''
                }`}
                onClick={() => isAdmin && onSelectLive(serviceKey, event.id)}
              >
                <span>{t(event.label)}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <Footer />
    </div>
  );
}