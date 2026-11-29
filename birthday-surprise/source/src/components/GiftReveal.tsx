import { motion } from "framer-motion";
import { Check, Lock } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { config } from "../config";
import { STOPS, useApp } from "../context/AppContext";
import { Heart, Sparkle, Teddy } from "./art/Art";
import { LoveButton, PhotoFrame, SectionTitle } from "./ui/ui";
import { rand } from "../lib/random";
import { fx } from "../lib/fx";
import { sfx } from "../lib/sound";

export type GiftStage = "closed" | "shaking" | "burst" | "message";

function Box({ stage }: { stage: GiftStage }) {
  const flying = stage === "burst" || stage === "message";
  return (
    <div className={`giftbox ${stage === "shaking" ? "is-shaking" : ""}`}>
      {flying && <motion.span className="rays" initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.7 }} />}
      <motion.div className="gift-lid" animate={flying ? { y: -330, x: 150, rotate: 48, opacity: 0 } : { y: 0 }} transition={{ duration: 0.9, ease: [0.2, 0.8, 0.3, 1] }}>
        <svg viewBox="0 0 120 60" className="gift-bow" aria-hidden>
          <path d="M60 52C38 6 4 12 14 36q10 22 46 16zm0 0C82 6 116 12 106 36q-10 22-46 16z" fill="#ffd84f" stroke="#fff" strokeWidth="4" />
          <circle cx="60" cy="50" r="11" fill="#ffc61a" stroke="#fff" strokeWidth="4" />
        </svg>
        <span className="gift-ribbon" />
      </motion.div>
      <div className="gift-body">
        <span className="gift-ribbon" />
        {Array.from({ length: 8 }, (_, i) => <Heart key={i} className="absolute w-5 opacity-80" color="#fff" style={{ left: `${[8, 25, 70, 85, 12, 28, 68, 83][i]}%`, top: `${[18, 58, 20, 62, 70, 28, 66, 28][i]}%`, rotate: `${rand(i) * 40 - 20}deg` }} />)}
      </div>
      {Array.from({ length: 6 }, (_, i) => <Sparkle key={i} className="twinkle absolute" color={i % 2 ? "#fff" : "#ffd45e"} style={{ left: `${[-14, 8, 94, 108, 50, 82][i]}%`, top: `${[36, 2, 6, 58, -20, 96][i]}%`, width: 18 + (i % 3) * 9, animationDelay: `${-i * 0.5}s` }} />)}
    </div>
  );
}

export default function GiftReveal({ onNight }: { onNight: (on: boolean) => void }) {
  const { goals, giftUnlocked, journeyDone, flag, go } = useApp();
  const gift = config.finalSurprise;
  const [stage, setStage] = useState<GiftStage>("closed");
  const timers = useRef<number[]>([]);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => () => { timers.current.forEach(clearTimeout); onNight(false); }, [onNight]);

  const open = () => {
    if (stage !== "closed") return;
    const later = (ms: number, f: () => void) => timers.current.push(window.setTimeout(f, ms));
    setStage("shaking"); sfx.click();
    later(300, () => sfx.scratch()); later(550, () => sfx.scratch());
    later(1100, () => {
      setStage("burst"); onNight(true); sfx.gift(); fx.confetti(220);
      const r = box.current?.getBoundingClientRect();
      if (r) { fx.hearts(r.left + r.width / 2, r.top + r.height * 0.4, 70, 1.8); fx.sparkles(r.left + r.width / 2, r.top, 50, 200); }
    });
    later(1900, () => sfx.confetti());
    later(3300, () => { setStage("message"); flag("gift"); window.scrollTo({ top: 0 }); fx.confetti(120); });
  };

  // slow shower of hearts while the message is on screen
  useEffect(() => {
    if (stage !== "message") return;
    const t = setInterval(() => fx.floatUp(Math.random() * window.innerWidth, window.innerHeight * 0.95, 2), 650);
    return () => clearInterval(t);
  }, [stage]);

  if (!giftUnlocked)
    return (
      <section className="mx-auto max-w-lg text-center">
        <SectionTitle title="Your Final Surprise">This one is locked until you finish the journey.</SectionTitle>
        <div className="relative mx-auto mt-10 w-fit grayscale-[.45]">
          <Box stage="closed" />
          <span className="big-lock"><Lock size={34} strokeWidth={3} /></span>
        </div>
        <ul className="mt-10 grid gap-2 text-left">
          {STOPS.filter((s) => s.id !== "gift").map((s) => (
            <li key={s.id}>
              <button type="button" className="todo" onClick={() => go(s.id)}>
                <span className={`todo-dot ${goals[s.id].done ? "is-done" : ""}`}>{goals[s.id].done && <Check size={16} strokeWidth={4} />}</span>
                <span className="min-w-0 flex-1"><span className="block font-extrabold">{s.title} {s.emoji}</span><span className="block text-sm font-semibold text-plum/60">{goals[s.id].done ? "Done" : goals[s.id].hint}</span></span>
              </button>
            </li>
          ))}
        </ul>
        {config.journey.allowEarlyUnlock && (
          <LoveButton className="mt-6" soft onClick={() => { flag("earlyUnlock"); sfx.reveal(); fx.confetti(60); }}>I can't wait. Unlock it now 🔓</LoveButton>
        )}
      </section>
    );

  if (stage === "message")
    return (
      <section className="mx-auto max-w-2xl text-center">
        <motion.div className="finale" initial={{ opacity: 0, scale: 0.4, y: 120 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: "spring", bounce: 0.35, duration: 1.2 }}>
          <Teddy hat wave className="mx-auto -mt-20 w-32" />
          <h1 className="script-title mt-2">{gift.title}</h1>
          {gift.paragraphs.map((p, i) => (
            <motion.p key={i} className="mx-auto mt-4 max-w-[34ch] font-note text-[1.7rem] leading-9 text-plum" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 + i * 1.1, duration: 0.8 }}>{p}</motion.p>
          ))}
          {gift.photo && (
            <motion.figure className="polaroid mx-auto mt-8 w-60" initial={{ opacity: 0, rotate: -20, scale: 0.5 }} animate={{ opacity: 1, rotate: 3, scale: 1 }} transition={{ delay: 1 + gift.paragraphs.length * 1.1, type: "spring", bounce: 0.4 }}>
              <span className="washi washi-1" />
              <PhotoFrame photo={gift.photo} index={0} />
              <figcaption className="polaroid-caption">{gift.photo.caption}</figcaption>
            </motion.figure>
          )}
        </motion.div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <LoveButton soft onClick={() => { setStage("closed"); onNight(false); }}>Open the gift again</LoveButton>
          <LoveButton soft onClick={() => { fx.confetti(180); sfx.confetti(); }} silent>More confetti 🎉</LoveButton>
          <LoveButton onClick={() => go("map")}>Back to the map</LoveButton>
        </div>
      </section>
    );

  return (
    <section className="mx-auto max-w-lg text-center">
      <SectionTitle title="Your Final Surprise">{journeyDone ? "You finished the whole journey. This is yours." : "Unlocked, just for you."}</SectionTitle>
      <div ref={box} className="mx-auto mt-14 w-fit">
        <motion.button type="button" className="no-tap-fx block" aria-label="Open the gift box" onClick={open} disabled={stage !== "closed"}
          animate={stage === "closed" ? { y: [0, -14, 0] } : { y: 0 }} transition={stage === "closed" ? { repeat: Infinity, duration: 3.2 } : undefined}>
          <Box stage={stage} />
        </motion.button>
      </div>
      <motion.div className="mt-12" animate={{ opacity: stage === "closed" ? 1 : 0 }}>
        <LoveButton onClick={open} disabled={stage !== "closed"} silent>Open your final gift 🎁</LoveButton>
      </motion.div>
    </section>
  );
}
