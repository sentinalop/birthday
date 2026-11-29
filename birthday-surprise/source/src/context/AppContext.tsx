import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { config } from "../config";
import { load, save } from "../lib/storage";
import { setSoundEnabled, sfx } from "../lib/sound";
import { fx } from "../lib/fx";

export type View = "home" | "map" | "memories" | "games" | "hearts" | "match" | "quiz" | "scratch" | "songs" | "reasons" | "letter" | "gift";
export type Stop = "memories" | "games" | "songs" | "reasons" | "letter" | "gift";
export type GameId = "hearts" | "match" | "quiz" | "scratch";

export const STOPS: { id: Stop; title: string; emoji: string }[] = [
  { id: "memories", title: "Our Memories", emoji: "📸" },
  { id: "games", title: "Little Games", emoji: "🎮" },
  { id: "songs", title: "Songs That Remind Me of You", emoji: "🎵" },
  { id: "reasons", title: "Reasons I Love You", emoji: "💌" },
  { id: "letter", title: "A Letter for You", emoji: "💗" },
  { id: "gift", title: "Your Final Surprise", emoji: "🎁" },
];

interface Progress {
  photos: number[]; games: GameId[]; song: boolean; reasons: number[];
  letter: boolean; earlyUnlock: boolean; gift: boolean;
}
const EMPTY: Progress = { photos: [], games: [], song: false, reasons: [], letter: false, earlyUnlock: false, gift: false };
const KEY = "birthday-progress-v1";

function useAppState() {
  const [stack, setStack] = useState<View[]>(["home"]);
  const view = stack[stack.length - 1];
  const historyWorks = useRef(false);

  useEffect(() => {
    try { history.replaceState({ stack: ["home"] }, ""); historyWorks.current = true; } catch { historyWorks.current = false; }
    const onPop = (e: PopStateEvent) => setStack(e.state?.stack ?? ["home"]);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [view]);

  const go = useCallback((next: View) => {
    sfx.click();
    setStack((s) => {
      if (s[s.length - 1] === next) { window.scrollTo({ top: 0, behavior: "smooth" }); return s; }
      return [...s, next].slice(-30);
    });
  }, []);

  // mirror the in-app stack into browser history so the phone's back gesture works too
  useEffect(() => {
    if (!historyWorks.current) return;
    const known: View[] = history.state?.stack ?? [];
    if (known.join() !== stack.join()) {
      try { history.pushState({ stack }, ""); } catch { historyWorks.current = false; }
    }
  }, [stack]);

  const back = useCallback(() => {
    sfx.click();
    // step back through browser history when we can, so both back buttons always agree
    if (historyWorks.current && history.state?.stack?.length > 1) history.back();
    else setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
  }, []);

  const [progress, setProgress] = useState<Progress>(() => load(KEY, EMPTY));
  useEffect(() => save(KEY, progress), [progress]);

  const [soundOn, setSoundOn] = useState(() => load("birthday-sound", { on: true }).on);
  useEffect(() => { setSoundEnabled(soundOn); save("birthday-sound", { on: soundOn }); }, [soundOn]);

  const add = useCallback(<K extends "photos" | "games" | "reasons">(key: K, value: Progress[K][number]) => {
    setProgress((p) => {
      const list = p[key] as (number | GameId)[];
      return list.includes(value) ? p : { ...p, [key]: [...list, value] };
    });
  }, []);
  const flag = useCallback((key: "song" | "letter" | "earlyUnlock" | "gift") => {
    setProgress((p) => (p[key] ? p : { ...p, [key]: true }));
  }, []);
  const reset = useCallback(() => setProgress(EMPTY), []);

  const goals = useMemo(() => {
    const j = config.journey;
    const photoGoal = Math.min(j.photosToOpen, config.photos.length);
    const gameGoal = Math.min(j.gamesToFinish, 4);
    const reasonGoal = Math.min(j.reasonsToDiscover, config.reasons.length);
    const count = (n: number, goal: number, noun: string) => `${Math.min(n, goal)}/${goal} ${noun}`;
    return {
      memories: { done: progress.photos.length >= photoGoal, hint: count(progress.photos.length, photoGoal, "photos opened") },
      games: { done: progress.games.length >= gameGoal, hint: count(progress.games.length, gameGoal, "games finished") },
      songs: { done: progress.song || !config.songs.length, hint: "Play one song" },
      reasons: { done: progress.reasons.length >= reasonGoal, hint: count(progress.reasons.length, reasonGoal, "reasons found") },
      letter: { done: progress.letter, hint: "Read to the end" },
      gift: { done: progress.gift, hint: "The grand finale" },
    } satisfies Record<Stop, { done: boolean; hint: string }>;
  }, [progress]);

  const doneCount = STOPS.filter((s) => goals[s.id].done).length;
  const journeyDone = STOPS.filter((s) => s.id !== "gift").every((s) => goals[s.id].done);
  const giftUnlocked = journeyDone || progress.earlyUnlock || progress.gift;

  /* little celebration whenever a stop is completed */
  const [toast, setToast] = useState<string | null>(null);
  const previous = useRef<Set<Stop> | null>(null);
  useEffect(() => {
    const now = new Set(STOPS.filter((s) => goals[s.id].done).map((s) => s.id));
    const before = previous.current;
    previous.current = now;
    if (!before) return;
    const fresh = STOPS.find((s) => s.id !== "gift" && now.has(s.id) && !before.has(s.id));
    if (!fresh) return;
    setToast(journeyDone ? "Your final surprise is unlocked 🎁" : `Stamp collected: ${fresh.title} ${fresh.emoji}`);
    fx.confetti(70); sfx.confetti();
  }, [goals, journeyDone]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(t);
  }, [toast]);

  return { view, go, back, canBack: stack.length > 1, progress, add, flag, reset, goals, doneCount, journeyDone, giftUnlocked, soundOn, setSoundOn, toast };
}

const Ctx = createContext<ReturnType<typeof useAppState> | null>(null);
export function AppProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={useAppState()}>{children}</Ctx.Provider>;
}
export function useApp() {
  const value = useContext(Ctx);
  if (!value) throw new Error("useApp must be used inside AppProvider");
  return value;
}
