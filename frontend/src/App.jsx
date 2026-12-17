import { useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { useLiveProgram } from './hooks/useLiveProgram';
import SelectLanguagePage from './pages/SelectLanguagePage';
import WelcomeScreen from './components/WelcomeScreen';
import PartScreen from './components/PartScreen';
import ProgramScreen from './components/ProgramScreen';

function AppContent() {
  const { language } = useLanguage();
  const [screen, setScreen] = useState('welcome'); // 'welcome' | 'part' | 'church' | 'graveside'
  const { activeEventId, activeService, isAdmin, setLiveEvent } = useLiveProgram();

  if (!language) {
  return <SelectLanguagePage />;
}

  return (
    <main className="app-shell">
      {screen === 'welcome' && (
        <WelcomeScreen onContinue={() => setScreen('part')} />
      )}

      {screen === 'part' && (
        <PartScreen
          activeService={activeService}
          onSelectService={(serviceKey) => setScreen(serviceKey)}
        />
      )}

      {(screen === 'church' || screen === 'graveside') && (
        <ProgramScreen
          serviceKey={screen}
          activeEventId={activeEventId}
          isAdmin={isAdmin}
          onSelectLive={setLiveEvent}
          onBack={() => setScreen('part')}
        />
      )}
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