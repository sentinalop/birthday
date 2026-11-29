import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useCallback, useState } from "react";
import { AppProvider, useApp, type View } from "./context/AppContext";
import { MusicProvider } from "./context/MusicContext";
import FloatingDecorations, { CursorMagic } from "./components/FloatingDecorations";
import LoadingScreen from "./components/LoadingScreen";
import IntroEnvelope from "./components/IntroEnvelope";
import BirthdayHero from "./components/BirthdayHero";
import LoveJourney from "./components/LoveJourney";
import MemoryGallery from "./components/MemoryGallery";
import GameHub from "./components/games/GameHub";
import HeartCatchGame from "./components/games/HeartCatchGame";
import MemoryMatchGame from "./components/games/MemoryMatchGame";
import CoupleQuiz from "./components/games/CoupleQuiz";
import ScratchCard from "./components/games/ScratchCard";
import ReasonsCards from "./components/ReasonsCards";
import SongsSection from "./components/SongsSection";
import MusicPlayer from "./components/MusicPlayer";
import LoveLetter from "./components/LoveLetter";
import GiftReveal from "./components/GiftReveal";
import NavigationDock, { TopBar } from "./components/NavigationDock";

const GAME_VIEWS: View[] = ["hearts", "match", "quiz", "scratch"];

function Screen({ view, onNight }: { view: View; onNight: (on: boolean) => void }) {
  switch (view) {
    case "home": return <BirthdayHero />;
    case "map": return <LoveJourney />;
    case "memories": return <MemoryGallery />;
    case "games": return <GameHub />;
    case "hearts": return <HeartCatchGame />;
    case "match": return <MemoryMatchGame />;
    case "quiz": return <CoupleQuiz />;
    case "scratch": return <ScratchCard />;
    case "songs": return <SongsSection />;
    case "reasons": return <ReasonsCards />;
    case "letter": return <LoveLetter />;
    case "gift": return <GiftReveal onNight={onNight} />;
  }
}

function World() {
  const { view, toast } = useApp();
  const [stage, setStage] = useState<"loading" | "intro" | "inside">("loading");
  const [night, setNight] = useState(false);
  const loaded = useCallback(() => setStage("intro"), []);
  const entered = useCallback(() => setStage("inside"), []);
  const game = GAME_VIEWS.includes(view);

  return (
    <>
      <FloatingDecorations night={night} />
      <AnimatePresence>
        {stage === "loading" && <LoadingScreen key="loading" onDone={loaded} />}
        {stage === "intro" && <IntroEnvelope key="intro" onDone={entered} />}
      </AnimatePresence>
      {stage === "inside" && (
        <>
          <TopBar />
          <main className="stage">
            <AnimatePresence mode="wait">
              <motion.div key={view}
                initial={game ? { opacity: 0, x: 140, rotate: 3 } : { opacity: 0, y: 50, scale: 0.94 }}
                animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
                exit={game ? { opacity: 0, x: -140, rotate: -3 } : { opacity: 0, y: -30, scale: 1.04 }}
                transition={{ duration: 0.32, ease: "easeOut" }}>
                <Screen view={view} onNight={setNight} />
              </motion.div>
            </AnimatePresence>
          </main>
          <MusicPlayer />
          <NavigationDock />
        </>
      )}
      <div aria-live="polite">
        <AnimatePresence>
          {toast && <motion.div key={toast} className="toast" initial={{ y: -80, x: "-50%", opacity: 0 }} animate={{ y: 0, x: "-50%", opacity: 1 }} exit={{ y: -80, x: "-50%", opacity: 0 }}>{toast}</motion.div>}
        </AnimatePresence>
      </div>
      <CursorMagic />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <MusicProvider>
          <World />
        </MusicProvider>
      </AppProvider>
    </MotionConfig>
  );
}
