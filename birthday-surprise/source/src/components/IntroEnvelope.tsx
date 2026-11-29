import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { config } from "../config";
import { Bow, Heart, Sparkle } from "./art/Art";
import { LoveButton } from "./ui/ui";
import { fx } from "../lib/fx";
import { sfx } from "../lib/sound";

type Phase = "idle" | "shake" | "heart" | "open" | "rise" | "fly";
const ORDER: Phase[] = ["idle", "shake", "heart", "open", "rise", "fly"];

export default function IntroEnvelope({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const at = (p: Phase) => ORDER.indexOf(phase) >= ORDER.indexOf(p);
  const envelope = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const mx = useMotionValue(0), my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-18, 18]), { stiffness: 120, damping: 14 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [14, -14]), { stiffness: 120, damping: 14 });

  const open = () => {
    if (phase !== "idle") return;
    mx.set(0); my.set(0);
    setPhase("shake"); sfx.click();
    const later = (ms: number, f: () => void) => timers.current.push(window.setTimeout(f, ms));
    later(750, () => { setPhase("heart"); sfx.collect(); fx.at(envelope.current, 16); });
    later(1500, () => { setPhase("open"); sfx.envelope(); });
    later(2300, () => {
      setPhase("rise");
      const r = envelope.current?.getBoundingClientRect();
      if (r) fx.sparkles(r.left + r.width / 2, r.top, 40, 170);
      fx.confetti(110); sfx.confetti();
    });
    later(4500, () => setPhase("fly"));
    later(5300, onDone);
  };

  return (
    <motion.main className="fixed inset-0 z-40 flex flex-col items-center justify-center overflow-hidden px-4"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}
      onPointerMove={(e) => { if (phase === "idle") { mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5); } }}>
      <motion.h1 className="script-title relative z-10 max-w-[14ch] text-center"
        animate={{ opacity: at("open") ? 0 : 1, y: at("open") ? -30 : 0 }}>
        {config.intro.envelopeText}
      </motion.h1>

      <motion.div className="relative mt-[clamp(2.5rem,10vh,6rem)] mb-[clamp(2rem,6vh,3.5rem)]"
        animate={phase === "fly" ? { scale: 3.4, y: 120, opacity: 0 } : at("open") ? { scale: 1, y: 50 } : { scale: 1, y: [0, -14, 0] }}
        transition={phase === "fly" ? { duration: 0.85, ease: "easeIn" } : at("open") ? { duration: 0.6 } : { y: { repeat: Infinity, duration: 3.6, ease: "easeInOut" } }}>
        {!at("open") && Array.from({ length: 7 }, (_, i) => (
          <motion.span key={i} className="pointer-events-none absolute z-10"
            style={{ left: `${[-9, 4, 96, 102, 48, 18, 80][i]}%`, top: `${[22, 96, 8, 72, -22, -14, 104][i]}%`, width: 14 + (i % 3) * 8 }}
            animate={{ y: [0, -14, 0], rotate: [-10, 10, -10], scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 2.4 + i * 0.35, delay: i * 0.2 }}>
            <Heart color={["#ff86ad", "#c9b2ff", "#ffb59a"][i % 3]} />
          </motion.span>
        ))}
        <div className="envelope-glow" />
        <motion.div ref={envelope} className="envelope no-tap-fx" style={{ rotateX, rotateY, transformPerspective: 900 }}
          animate={phase === "shake" ? { x: [0, -9, 9, -8, 8, -5, 5, 0], rotateZ: [0, -2.5, 2.5, -2, 2, -1, 1, 0] } : { x: 0 }}
          transition={{ duration: 0.7 }} whileHover={phase === "idle" ? { scale: 1.06 } : undefined}
          onClick={open}>
          <div className="env-back" />
          <motion.div className="env-flap"
            animate={{ rotateX: at("open") ? 180 : 0, zIndex: at("open") ? 1 : 4 }}
            transition={{ rotateX: { duration: 0.7, ease: [0.5, 0, 0.2, 1] }, zIndex: { delay: at("open") ? 0.32 : 0 } }}>
            <div className="env-flap-shape" />
          </motion.div>
          <motion.div className="env-card"
            animate={at("rise") ? { y: "-72%", scale: 1.04 } : { y: "0%" }}
            transition={{ type: "spring", duration: 1.4, bounce: 0.3 }}>
            <Bow className="w-14" />
            <p className="font-script text-[clamp(1.5rem,7vw,2.3rem)] leading-tight text-berry">Happy Birthday</p>
            <p className="font-note text-lg text-plum">{config.her.name}, this is all for you</p>
          </motion.div>
          <div className="env-front"><div className="env-front-left" /><div className="env-front-right" /><div className="env-front-bottom" /></div>
          <AnimatePresence>
            {!at("open") && (
              <motion.div className="env-seal" exit={{ scale: 0, opacity: 0, rotate: 40 }}
                animate={phase === "heart" ? { scale: [1, 1.9, 1.5] } : { scale: 1 }}>
                <Heart color="#e8467b" />
              </motion.div>
            )}
          </AnimatePresence>
          <Sparkle className="twinkle absolute -right-6 -top-7 w-10" />
          <Sparkle className="twinkle absolute -bottom-6 -left-5 w-7" color="#fff" />
        </motion.div>
      </motion.div>

      <motion.div className="relative z-10" animate={{ opacity: phase === "idle" ? 1 : 0, y: phase === "idle" ? 0 : 30 }} style={{ pointerEvents: phase === "idle" ? "auto" : "none" }}>
        <LoveButton onClick={open} disabled={phase !== "idle"} silent>{config.intro.button}</LoveButton>
      </motion.div>
      {phase === "fly" && <motion.div className="pointer-events-none fixed inset-0 z-20 bg-[#ffeaf3]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} />}
    </motion.main>
  );
}
