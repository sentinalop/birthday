import { motion } from "framer-motion";
import { ArrowLeft, Camera, Gamepad2, Gift, Heart, Home, Lock, Mail, Map, Music, Volume2, VolumeX, type LucideIcon } from "lucide-react";
import { useApp, type Stop, type View } from "../context/AppContext";
import ProgressTracker from "./ProgressTracker";
import { sfx, setSoundEnabled } from "../lib/sound";

const ITEMS: { view: View; label: string; Icon: LucideIcon; tint: string }[] = [
  { view: "home", label: "Home", Icon: Home, tint: "#ffd0e0" },
  { view: "map", label: "Map", Icon: Map, tint: "#fff0a8" },
  { view: "memories", label: "Memories", Icon: Camera, tint: "#ffdcc6" },
  { view: "games", label: "Games", Icon: Gamepad2, tint: "#cfe9ff" },
  { view: "songs", label: "Songs", Icon: Music, tint: "#dfd2ff" },
  { view: "reasons", label: "Reasons", Icon: Heart, tint: "#ffd0e0" },
  { view: "letter", label: "Letter", Icon: Mail, tint: "#ffdcc6" },
  { view: "gift", label: "Surprise", Icon: Gift, tint: "#e7ccff" },
];
const GAMES: View[] = ["hearts", "match", "quiz", "scratch"];

export function TopBar() {
  const { back, canBack, soundOn, setSoundOn } = useApp();
  return (
    <header className="topbar">
      <motion.button type="button" className="round-btn" onClick={back} disabled={!canBack} aria-label="Go back" whileTap={{ scale: 0.85, x: -4 }}>
        <ArrowLeft size={22} strokeWidth={2.75} />
      </motion.button>
      <ProgressTracker />
      <motion.button type="button" className="round-btn" aria-pressed={soundOn} aria-label={soundOn ? "Turn sound off" : "Turn sound on"} whileTap={{ scale: 0.85 }}
        onClick={() => { if (!soundOn) { setSoundEnabled(true); sfx.collect(); } setSoundOn(!soundOn); }}>
        {soundOn ? <Volume2 size={22} strokeWidth={2.5} /> : <VolumeX size={22} strokeWidth={2.5} />}
      </motion.button>
    </header>
  );
}

export default function NavigationDock() {
  const { view, go, goals, giftUnlocked } = useApp();
  const current: View = GAMES.includes(view) ? "games" : view;
  return (
    <motion.nav className="dock" aria-label="Places" initial={{ y: 120 }} animate={{ y: 0 }} transition={{ type: "spring", bounce: 0.35, delay: 0.3 }}>
      {ITEMS.map(({ view: v, label, Icon, tint }) => {
        const active = current === v;
        const done = v in goals && goals[v as Stop].done;
        const locked = v === "gift" && !giftUnlocked;
        return (
          <button key={v} type="button" className={`dock-item ${active ? "is-active" : ""}`} aria-current={active ? "page" : undefined}
            aria-label={locked ? `${label}, locked` : label} onClick={() => go(v)}>
            {active && <motion.span layoutId="dock-bubble" className="dock-bubble" style={{ background: tint }} transition={{ type: "spring", bounce: 0.4, duration: 0.6 }} />}
            <span className="dock-icon"><Icon size={21} strokeWidth={2.4} /></span>
            <span className="dock-label">{label}</span>
            {locked ? <Lock className="dock-badge text-plum" size={11} strokeWidth={3.5} /> : done ? <Heart className="dock-badge fill-[#f0558a] text-[#f0558a]" size={11} /> : null}
          </button>
        );
      })}
    </motion.nav>
  );
}
