import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { config } from "../config";
import { useApp } from "../context/AppContext";
import { Bow, Flower, Heart, Sparkle } from "./art/Art";
import { LoveButton, SectionTitle } from "./ui/ui";
import { fx } from "../lib/fx";
import { sfx } from "../lib/sound";

type Stage = "sealed" | "opening" | "reading" | "keeping" | "kept";

export default function LoveLetter() {
  const { progress, flag, go } = useApp();
  const letter = config.letter;
  const lines = useMemo(() => [letter.greeting, ...letter.paragraphs, letter.closing, letter.signature], [letter]);
  const total = useMemo(() => lines.reduce((n, l) => n + [...l].length, 0), [lines]);
  const [stage, setStage] = useState<Stage>("sealed");
  const [typed, setTyped] = useState(0);
  const cursor = useRef<HTMLSpanElement>(null);
  const follow = useRef(true);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const finished = typed >= total;

  const open = () => {
    if (stage !== "sealed") return;
    setStage("opening"); sfx.envelope();
    timers.current.push(window.setTimeout(() => { setStage("reading"); window.scrollTo({ top: 0 }); }, 2100));
  };

  useEffect(() => {
    if (stage !== "reading" || finished) return;
    // a short breath at punctuation and between paragraphs
    let seen = 0, wait = Math.max(5, letter.typingSpeed || 32);
    for (const line of lines) {
      const chars = [...line];
      if (typed <= seen + chars.length) {
        const prev = chars[typed - seen - 1] ?? "";
        if (typed === seen + chars.length) wait *= 12; else if (/[.!?…]/.test(prev)) wait *= 8; else if (prev === ",") wait *= 4;
        break;
      }
      seen += chars.length;
    }
    const t = setTimeout(() => setTyped((n) => n + 1), wait);
    return () => clearTimeout(t);
  }, [stage, typed, finished, lines, letter.typingSpeed]);

  useEffect(() => {
    if (stage === "reading" && !finished && follow.current && typed % 8 === 0) cursor.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [typed, stage, finished]);
  useEffect(() => {
    const stop = () => { follow.current = false; };
    window.addEventListener("wheel", stop, { passive: true }); window.addEventListener("touchmove", stop, { passive: true });
    return () => { window.removeEventListener("wheel", stop); window.removeEventListener("touchmove", stop); };
  }, []);
  useEffect(() => {
    if (stage === "reading" && finished) { flag("letter"); sfx.reveal(); fx.floatUp(window.innerWidth / 2, window.innerHeight * 0.65, 24); }
  }, [stage, finished, flag]);

  const keep = () => {
    setStage("keeping"); sfx.gift(); window.scrollTo({ top: 0, behavior: "smooth" });
    timers.current.push(window.setTimeout(() => { setStage("kept"); fx.confetti(150); fx.hearts(window.innerWidth / 2, window.innerHeight * 0.4, 40, 1.4); sfx.win(); }, 1300));
  };

  let remaining = typed;
  return (
    <section className="mx-auto max-w-2xl">
      <SectionTitle title="A Letter for You">{stage === "sealed" ? "It's sealed with a heart. Tap to open." : undefined}</SectionTitle>
      <AnimatePresence mode="wait">
        {(stage === "sealed" || stage === "opening") && (
          <motion.div key="envelope" className="flex flex-col items-center gap-10 pt-16" exit={{ opacity: 0, scale: 1.25 }} transition={{ duration: 0.45 }}>
            <motion.button type="button" className="envelope envelope-paper no-tap-fx" aria-label="Open the letter" onClick={open}
              animate={stage === "sealed" ? { y: [0, -12, 0], rotate: [-1.5, 1.5, -1.5] } : { y: 40, rotate: 0 }}
              transition={stage === "sealed" ? { repeat: Infinity, duration: 4 } : { duration: 0.4 }} whileHover={stage === "sealed" ? { scale: 1.04 } : undefined}>
              <span className="env-back" />
              <motion.span className="env-flap" animate={{ rotateX: stage === "opening" ? 180 : 0, zIndex: stage === "opening" ? 1 : 4 }} transition={{ rotateX: { duration: 0.65, delay: 0.15 }, zIndex: { delay: stage === "opening" ? 0.5 : 0 } }}><span className="env-flap-shape" /></motion.span>
              <motion.span className="env-card env-paper" animate={stage === "opening" ? { y: ["0%", "-70%", "-74%"], scale: [1, 1, 1.12] } : { y: "0%" }} transition={{ duration: 1.2, delay: 0.85, times: [0, 0.7, 1] }}>
                <span className="font-script text-3xl text-berry">{letter.greeting}</span><i /><i /><i />
              </motion.span>
              <span className="env-front"><span className="env-front-left" /><span className="env-front-right" /><span className="env-front-bottom" /></span>
              <motion.span className="env-seal" animate={stage === "opening" ? { scale: 0, rotate: 90 } : { scale: [1, 1.12, 1] }} transition={stage === "opening" ? { duration: 0.25 } : { repeat: Infinity, duration: 1.4 }}><Heart color="#e8467b" /></motion.span>
              <Sparkle className="twinkle absolute -right-5 -top-6 w-9" />
            </motion.button>
            {stage === "sealed" && <LoveButton onClick={open} silent>Open my letter 💌</LoveButton>}
          </motion.div>
        )}

        {stage === "reading" && (
          <motion.div key="paper" initial={{ scaleY: 0.15, scaleX: 0.6, opacity: 0, y: 80 }} animate={{ scaleY: 1, scaleX: 1, opacity: 1, y: 0 }} exit={{ scale: 0.05, rotate: 220, opacity: 0, y: 120 }} transition={{ type: "spring", bounce: 0.25, duration: 0.9 }}>
            <article className="paper">
              <Bow className="absolute -top-6 left-1/2 w-20 -translate-x-1/2" />
              <Flower className="sway absolute -left-3 top-10 w-12" /><Flower className="sway absolute -right-3 bottom-24 w-14" color="#d4c2ff" />
              <Sparkle className="twinkle absolute right-6 top-8 w-6" /><Sparkle className="twinkle absolute bottom-10 left-7 w-5" color="#ffb3cd" />
              <div className="sr-only">{lines.map((l, i) => <p key={i}>{l}</p>)}</div>
              <div aria-hidden>
                {lines.map((line, i) => {
                  const chars = [...line];
                  const shown = Math.max(0, Math.min(chars.length, remaining));
                  const here = remaining >= 0 && remaining <= chars.length && (remaining > 0 || i === 0);
                  const isLast = i === lines.length - 1;
                  remaining -= chars.length;
                  const cls = isLast ? "paper-signature" : i === 0 ? "paper-greeting" : i === lines.length - 2 ? "paper-closing" : "paper-line";
                  return (
                    <p key={i} className={cls}>
                      <span>{chars.slice(0, shown).join("")}</span>
                      {(here || (finished && isLast)) && <span ref={cursor} className="cursor" />}
                      <span className="invisible">{chars.slice(shown).join("")}</span>
                    </p>
                  );
                })}
              </div>
              {finished && <motion.div className="mx-auto mt-4 w-16" initial={{ scale: 0 }} animate={{ scale: [0, 1.4, 1, 1.15, 1] }} transition={{ duration: 1.2 }}><Heart /></motion.div>}
            </article>
            <div className={`mt-8 flex justify-center ${finished ? "" : "skip-bar"}`}>
              {finished ? (
                <LoveButton onClick={keep} silent>Keep this forever 💗</LoveButton>
              ) : (
                <button type="button" className="chip" onClick={() => { sfx.click(); setTyped(total); }}>Show the whole letter</button>
              )}
            </div>
          </motion.div>
        )}

        {(stage === "keeping" || stage === "kept") && (
          <motion.div key="locket" className="flex flex-col items-center gap-5 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <motion.div className="locket" initial={{ scale: 0, rotate: -180 }} animate={{ scale: stage === "kept" ? [1, 1.06, 1] : 1, rotate: 0 }}
              transition={stage === "kept" ? { repeat: Infinity, duration: 1.5 } : { type: "spring", duration: 1.2, bounce: 0.4 }}>
              <span className="locket-rays" />
              <Heart className="relative w-full" color="#f4669a" />
              <span className="absolute inset-0 grid place-items-center pb-4 font-script text-4xl text-white">Forever</span>
            </motion.div>
            {stage === "kept" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-4">
                <p className="font-note text-3xl text-plum" role="status">{letter.keptMessage}</p>
                <div className="flex flex-wrap justify-center gap-3">
                  <LoveButton soft onClick={() => { follow.current = true; setStage("reading"); }}>Read it again</LoveButton>
                  <LoveButton onClick={() => go(progress.gift ? "map" : "gift")}>{progress.gift ? "Back to the map" : "Visit the last surprise 🎁"}</LoveButton>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
