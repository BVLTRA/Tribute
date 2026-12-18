import { useEffect, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import {
  LanguageProvider,
  useLanguage,
  SCREEN_STORAGE_KEY,
  isProgramScreen,
} from "./context/LanguageContext";
import { useLiveProgram } from "./hooks/useLiveProgram";
import SelectLanguagePage from "./pages/SelectLanguagePage";
import WelcomePage from "./pages/WelcomePage";
import PartPage from "./pages/PartPage";
import ObituaryPage from './pages/ObituaryPage';
import ThankYouPage from './pages/ThankYouPage';
import ProgramPage from "./pages/ProgramPage";
import Footer from "./components/Footer";

const layerExit = { transition: { duration: 0.25 } };

function AppContent() {
  const { language } = useLanguage();
  const [screen, setScreen] = useState(() => {
    const lastScreen = sessionStorage.getItem(SCREEN_STORAGE_KEY);
    return isProgramScreen(lastScreen) ? lastScreen : "welcome";
  });

  const {
    activeEventId,
    activeService,
    isAdmin,
    isOnline,
    setLiveEvent,
    resetLiveEvent,
  } = useLiveProgram();

  const currentView = !language ? "select-language" : screen;

  useEffect(() => {
    sessionStorage.setItem(SCREEN_STORAGE_KEY, currentView);
    window.scrollTo(0, 0);
  }, [currentView]);

  return (
    <main className="app-shell">
      <div className="page-stage">
        <LayoutGroup>
          <AnimatePresence initial={false}>
            {currentView === "select-language" && (
              <motion.div
                key="select-language"
                className="page-layer"
                exit={layerExit}
              >
                <SelectLanguagePage />
              </motion.div>
            )}

            {currentView === "welcome" && (
              <motion.div key="welcome" className="page-layer" exit={layerExit}>
                <WelcomePage onContinue={() => setScreen("part")} />
              </motion.div>
            )}

            {currentView === 'part' && (
              <motion.div key="part" className="page-layer" exit={layerExit}>
                <PartPage
                  activeService={activeService}
                  onSelectService={(serviceKey) => setScreen(serviceKey)}
                  onOpenObituary={() => setScreen('obituary')}
                  onOpenThankYou={() => setScreen('thank-you')}
                />
              </motion.div>
            )}

            {currentView === 'obituary' && (
              <motion.div key="obituary" className="page-layer" exit={layerExit}>
                <ObituaryPage onBack={() => setScreen('part')} />
              </motion.div>
            )}

            {currentView === 'thank-you' && (
              <motion.div key="thank-you" className="page-layer" exit={layerExit}>
                <ThankYouPage onBack={() => setScreen('part')} />
              </motion.div>
            )}

            {(currentView === "home" || currentView === "graveside") && (
              <motion.div
                key={currentView}
                className="page-layer"
                exit={layerExit}
              >
                <ProgramPage
                  serviceKey={currentView}
                  activeEventId={activeEventId}
                  isAdmin={isAdmin}
                  isOnline={isOnline}
                  onSelectLive={setLiveEvent}
                  onResetLive={resetLiveEvent}
                  onBack={() => setScreen("part")}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </LayoutGroup>
      </div>

      <Footer />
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
