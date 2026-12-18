import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { MoveLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SERVICES } from '../data/programData';
import homeIcon from '../assets/church-icon.svg';
import gravesideIcon from '../assets/graveside-icon.svg';
import translateSvg from '../assets/translate.svg';
import { MOVE, fadeProps } from '../motion';
import './ProgramPage.css';

const SERVICE_ICONS = {
  home: homeIcon,
  graveside: gravesideIcon,
};

const CLOSING_ITEM_IDS = new Set(['home-7', 'grave-2-8']);

export default function ProgramPage({
  serviceKey,
  activeEventId,
  isAdmin,
  isOnline,
  onSelectLive,
  onResetLive,
  onBack,
}) {
  const { language, t, ui, toggleLanguage } = useLanguage();
  const activeItemRef = useRef(null);
  const service = SERVICES[serviceKey] || { mc: null, items: [] };
  const serviceTitle =
    serviceKey === 'home' ? ui.homeHeading : ui.gravesideHeading;

  useEffect(() => {
    if (!activeEventId || !activeItemRef.current) return;

    const timer = setTimeout(() => {
      activeItemRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 120);

    return () => clearTimeout(timer);
  }, [activeEventId, serviceKey]);

  return (
    <div className="page program-page">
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

      <motion.section className="gable-panel" {...fadeProps}>
        <img
          src={SERVICE_ICONS[serviceKey]}
          alt=""
          className="service-icon"
          aria-hidden="true"
        />

        <motion.div key={language} className="program-body" {...fadeProps}>
          <header className="service-header">
            <h1 className="service-heading">
              {ui.serviceHeading}:
              <span className="service-heading__sub">{serviceTitle}</span>
            </h1>

            {service.mc && (
              <p className="service-mc">
                <span className="service-mc__label">{ui.mcLabel}:</span>{' '}
                <span className="service-mc__name">{t(service.mc)}</span>
              </p>
            )}

            {isAdmin && (
              <div className="admin-bar">
                <p className="admin-hint">
                  {isOnline
                    ? 'Live control active — tap an item'
                    : 'Offline — live control paused'}
                </p>
                <button
                  type="button"
                  className="admin-reset-btn"
                  onClick={onResetLive}
                  disabled={!activeEventId || !isOnline}
                >
                  Reset
                </button>
              </div>
            )}
          </header>

          <ol className="timeline">
            {service.items.map((item) => {
              const depthClass = `depth-${item.depth || 0}`;

              if (item.isGroup) {
                return (
                  <li key={item.id} className={`timeline-group ${depthClass}`}>
                    <span className="timeline-num">{item.number}</span>
                    <span className="timeline-group__label">
                      {t(item.label)}
                    </span>
                  </li>
                );
              }

              const isActive = item.id === activeEventId;
              const speaker = t(item.speaker);

              return (
                <li
                  key={item.id}
                  ref={isActive ? activeItemRef : null}
                  className={`timeline-item ${depthClass} ${
                    isActive ? 'is-active' : ''
                  } ${isAdmin && isOnline ? 'is-clickable' : ''}`}
                  onClick={() =>
                    isAdmin && isOnline && onSelectLive(serviceKey, item.id)
                  }
                >
                  {isActive && (
                    <motion.span
                      layoutId="live-event-pill"
                      transition={MOVE}
                      className="timeline-pill"
                      aria-hidden="true"
                    />
                  )}

                  <div className="timeline-item__content">
                    <span className="timeline-num">{item.number}</span>
                    <div className="timeline-item__text">
                      <span className="timeline-item__label">
                        {t(item.label)}
                      </span>
                      {speaker && (
                        <span className="timeline-item__speaker">{speaker}</span>
                      )}
                      {isActive && item.id === 'home-4' && (
                        <motion.p
                          className="timeline-item__hint"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.25 }}
                        >
                          {ui.obituaryLiveHint}
                        </motion.p>
                              )}
                              {CLOSING_ITEM_IDS.has(item.id) && (
                        <p className="timeline-item__hint">{ui.thankYouHint}</p>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </motion.div>
      </motion.section>
    </div>
  );
}