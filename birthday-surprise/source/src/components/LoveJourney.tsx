import { motion } from "framer-motion";
import { Check, Lock, RotateCcw } from "lucide-react";
import { useState, type ReactNode } from "react";
import { STOPS, useApp, type Stop } from "../context/AppContext";
import { Bow, Cupcake, Flower, GiftBox, Heart, MusicNote, Sparkle, Teddy } from "./art/Art";
import { SectionTitle } from "./ui/ui";
import { fx } from "../lib/fx";
import { sfx } from "../lib/sound";

/* Each island has its own little animated scene. */
const SCENES: Record<Stop, ReactNode> = {
  memories: (
    <>
      <span className="mini-polaroid swing" style={{ left: "18%", top: "14%", rotate: "-12deg" }}><Heart className="w-6" color="#ff9fc0" /></span>
      <span className="mini-polaroid swing" style={{ left: "49%", top: "5%", rotate: "9deg", animationDelay: "-1.2s" }}><Flower className="w-8" color="#c3acff" /></span>
      <Flower className="sway absolute bottom-[38%] right-[12%] w-7" />
    </>
  ),
  games: (
    <>
      <span className="arcade bob"><span className="arcade-screen"><Heart className="heart-beat w-7" /></span><i /><i /></span>
      <Sparkle className="twinkle absolute left-[18%] top-[12%] w-6" />
      <Cupcake className="bob absolute bottom-[36%] right-[10%] w-9" />
    </>
  ),
  songs: (
    <>
      <span className="vinyl vinyl-spin absolute left-[28%] top-[9%] w-[44%]" />
      {[0, 1, 2].map((i) => <MusicNote key={i} className="note-rise absolute w-5" style={{ left: `${[12, 74, 82][i]}%`, top: `${[34, 12, 42][i]}%`, animationDelay: `${-i * 0.9}s` }} color={["#a98bf0", "#ff86ad", "#6fb7f5"][i]} />)}
    </>
  ),
  reasons: (
    <>
      {[0, 1, 2].map((i) => (
        <span key={i} className="mini-mail bob" style={{ left: `${[14, 37, 62][i]}%`, top: `${[26, 6, 22][i]}%`, animationDelay: `${-i * 0.7}s`, rotate: `${[-14, 3, 15][i]}deg` }}><Heart className="w-4" /></span>
      ))}
      <Flower className="sway absolute bottom-[36%] left-[10%] w-7" color="#d4c2ff" />
    </>
  ),
  letter: (
    <>
      <span className="mini-letter bob"><i /><i /><i /><Heart className="absolute -bottom-2 -right-2 w-8" color="#e8467b" /></span>
      <Bow className="absolute left-[14%] top-[12%] w-10 -rotate-12" />
      <Sparkle className="twinkle absolute right-[14%] top-[16%] w-6" />
    </>
  ),
  gift: (
    <>
      <span className="gift-halo" />
      <GiftBox className="bob absolute left-[27%] top-[6%] w-[46%]" />
      <Sparkle className="twinkle absolute left-[14%] top-[20%] w-6" />
      <Sparkle className="twinkle absolute right-[15%] top-[8%] w-4" color="#fff" />
    </>
  ),
};

const TINT: Record<Stop, [string, string]> = {
  memories: ["#ffd3e2", "#f2a9c4"], games: ["#cfe9ff", "#a4cdf2"], songs: ["#dfd2ff", "#bda8f0"],
  reasons: ["#ffdcc6", "#f5b695"], letter: ["#fff0a8", "#f2d271"], gift: ["#ffd0ee", "#d9a2e3"],
};

export default function LoveJourney() {
  const { go, goals, giftUnlocked, doneCount, reset } = useApp();
  const [confirming, setConfirming] = useState(false);
  const next = STOPS.find((s) => !goals[s.id].done)?.id;

  return (
    <section className="mx-auto max-w-5xl">
      <SectionTitle title="Our Little Love Journey">
        {doneCount === 6 ? "You explored the whole sky. Visit any island again whenever you like." : "Hop between the islands, collect a stamp on each, and the last gift will open."}
      </SectionTitle>
      <div className="journey">
        <svg className="journey-path journey-path-wide" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <path d="M17 24C28 6 40 8 50 22S72 38 83 25C99 38 99 62 83 75 72 94 60 92 50 77S28 62 17 76" />
        </svg>
        <svg className="journey-path journey-path-tall" viewBox="0 0 100 600" preserveAspectRatio="none" aria-hidden>
          <path d="M29 100C29 160 71 140 71 200S29 240 29 300 71 340 71 400 29 440 29 500" />
        </svg>
        {STOPS.map((s, i) => {
          const done = goals[s.id].done;
          const locked = s.id === "gift" && !giftUnlocked;
          return (
            <motion.div key={s.id} className={`island island-${i}`} initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 + i * 0.12, type: "spring", bounce: 0.45 }}>
              <button type="button" className="island-btn" style={{ animationDelay: `${-i * 0.9}s` }}
                aria-label={`${s.title}. ${done ? "Completed" : locked ? "Locked" : goals[s.id].hint}`}
                onClick={(e) => { if (locked) sfx.locked(); else fx.at(e.currentTarget, 12); go(s.id); }}>
                <span className="island-art">
                  <svg viewBox="0 0 200 110" className="island-land" aria-hidden>
                    <path d="M12 34q12 52 52 60l12 14 14-10 16 8 14-14q58-8 68-58z" fill={TINT[s.id][1]} />
                    <ellipse cx="100" cy="34" rx="94" ry="28" fill={TINT[s.id][0]} stroke="#fff" strokeWidth="5" />
                    <path d="M40 62l8 16M130 70l-5 14M88 74l3 16" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".55" />
                  </svg>
                  <span className={`island-scene ${locked ? "grayscale-[.65]" : ""}`}>{SCENES[s.id]}</span>
                  {done && <motion.span className="stamp" initial={{ scale: 2, rotate: 30 }} animate={{ scale: 1, rotate: -12 }}><Check size={22} strokeWidth={4} /></motion.span>}
                  {locked && <span className="stamp stamp-lock"><Lock size={19} strokeWidth={3} /></span>}
                  {next === s.id && <span className="guide"><Teddy wave className="w-full" /><span className="guide-bubble">{locked ? "Almost!" : "Next stop!"}</span></span>}
                </span>
                <span className="island-name">{s.title} {s.emoji}</span>
                <span className="island-hint">{done ? "Stamp collected" : locked ? "Locked until the other five are done" : goals[s.id].hint}</span>
              </button>
            </motion.div>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-sm font-bold text-plum/70">
        {confirming ? (
          <>
            <span>Clear all stamps and start the journey again?</span>
            <button type="button" className="chip" onClick={() => { sfx.click(); reset(); setConfirming(false); }}>Yes, start over</button>
            <button type="button" className="chip" onClick={() => { sfx.click(); setConfirming(false); }}>Keep my stamps</button>
          </>
        ) : (
          <button type="button" className="chip" onClick={() => { sfx.click(); setConfirming(true); }}><RotateCcw size={15} /> Start the journey over</button>
        )}
      </div>
    </section>
  );
}
