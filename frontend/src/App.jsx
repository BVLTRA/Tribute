import { useState } from 'react';
import { AnimatePresence, LayoutGroup } from 'motion/react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { useLiveProgram } from './hooks/useLiveProgram';
import SelectLanguagePage from './pages/SelectLanguagePage';
import WelcomePage from './pages/WelcomePage';
import PartScreen from './components/PartScreen';
import ProgramScreen from './components/ProgramScreen';

function AppContent() {
  const { language } = useLanguage();
  const [screen, setScreen] = useState('welcome');
  const { activeEventId, activeService, isAdmin, setLiveEvent } = useLiveProgram();

  const currentView = !language ? 'select-language' : screen;

  return (
    <main className="app-shell">
      <LayoutGroup>
        <AnimatePresence mode="popLayout">
          {currentView === 'select-language' && (
            <SelectLanguagePage key="select-language" />
          )}

          {currentView === 'welcome' && (
            <WelcomePage
              key="welcome"
              onContinue={() => setScreen('part')}
            />
          )}

          {currentView === 'part' && (
            <PartScreen
              key="part"
              activeService={activeService}
              onSelectService={(serviceKey) => setScreen(serviceKey)}
            />
          )}

          {(currentView === 'church' || currentView === 'graveside') && (
            <ProgramScreen
              key={currentView}
              serviceKey={currentView}
              activeEventId={activeEventId}
              isAdmin={isAdmin}
              onSelectLive={setLiveEvent}
              onBack={() => setScreen('part')}
            />
          )}
        </AnimatePresence>
      </LayoutGroup>
    </main>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}