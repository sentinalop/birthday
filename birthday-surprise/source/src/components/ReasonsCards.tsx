import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { config } from "../config";
import { useApp } from "../context/AppContext";
import { Bow, Flower, Heart, HEART_D, Sparkle, Teddy } from "./art/Art";
import { SectionTitle } from "./ui/ui";
import { fx } from "../lib/fx";
import { sfx } from "../lib/sound";

const SHAPES = ["heart", "envelope", "sticky", "note"] as const;
const PAPERS = ["#ffd3e2", "#e2d7ff", "#fff0a8", "#d2eaff", "#ffddc8"];

function Front({ shape, color, n }: { shape: (typeof SHAPES)[number]; color: string; n: number }) {
  if (shape === "heart")
    return (
      <span className="rface rface-heart">
        <svg viewBox="0 0 100 96" aria-hidden><path d={HEART_D} fill={["#ff9dbc", "#c8b0ff", "#ffab8f"][n % 3]} stroke="#fff" strokeWidth="4" /><path d="M18 33c0-9 6-15 13-15" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".8" /></svg>
        <span className="absolute inset-0 grid place-items-center pb-3 font-note text-2xl text-white drop-shadow">Open me</span>
      </span>
    );
  if (shape === "envelope")
    return (
      <span className="rface rface-envelope" style={{ background: color }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden><path d="M0 100 50 52l50 48z" fill="#fff" opacity=".35" /><path d="M0 0l50 58L100 0z" fill="#fff" opacity=".6" /></svg>
        <Heart className="absolute left-1/2 top-[52%] w-10 -translate-x-1/2 -translate-y-1/2" color="#e8467b" />
        <span className="absolute inset-x-0 bottom-2 font-note text-lg text-plum">For you</span>
      </span>
    );
  if (shape === "sticky")
    return (
      <span className="rface rface-sticky" style={{ background: color }}>
        <span className="pin" /><Flower className="w-14" color="#ffa9c6" /><span className="font-note text-xl text-plum">Psst…</span>
      </span>
    );
  return (
    <span className="rface rface-note">
      <Bow className="w-16" color={["#ff8fb5", "#b79cff"][n % 2]} /><span className="font-note text-xl text-plum">A tiny note</span><Sparkle className="w-5" />
    </span>
  );
}

export default function ReasonsCards() {
  const { progress, add } = useApp();
  const reasons = config.reasons;
  // cards she already discovered start face up
  const [up, setUp] = useState<Set<number>>(() => new Set(progress.reasons));
  const found = progress.reasons.filter((i) => i < reasons.length).length;
  const celebrated = useRef(found === reasons.length);

  const flip = (i: number, el: Element) => {
    sfx.flip();
    const next = new Set(up);
    if (next.has(i)) next.delete(i);
    else {
      next.add(i); add("reasons", i);
      const r = el.getBoundingClientRect(); fx.floatUp(r.left + r.width / 2, r.top + r.height / 2, 10); sfx.collect();
      if (!celebrated.current && new Set([...progress.reasons, i]).size >= reasons.length) { celebrated.current = true; fx.confetti(160); sfx.win(); }
    }
    setUp(next);
  };

  return (
    <section className="mx-auto max-w-5xl">
      <SectionTitle title="Little Things I Love About You">Every card is hiding one. Tap to open it, tap again to tuck it back.</SectionTitle>
      <div className="counter" aria-live="polite">
        <span className="w-10 shrink-0"><Teddy className="w-full" /></span>
        <span className="flex-1">
          <span className="block font-extrabold tabular-nums text-plum">Reasons discovered: {found}/{reasons.length}</span>
          <span className="quiz-track !mb-0 mt-1 block !h-3"><motion.span className="quiz-fill block" animate={{ width: `${(found / Math.max(reasons.length, 1)) * 100}%` }} /></span>
        </span>
      </div>
      {found === reasons.length && found > 0 && <p className="mb-6 text-center font-note text-2xl text-berry">You found every single one. I could still write a hundred more.</p>}
      <div className="reasons-grid">
        {reasons.map((reason, i) => {
          const open = up.has(i);
          const color = PAPERS[i % PAPERS.length];
          const size = reason.length > 110 ? "text-base leading-5" : reason.length > 60 ? "text-lg leading-6" : "text-[1.4rem] leading-7";
          return (
            <motion.button key={i} type="button" className="rcard no-tap-fx" aria-pressed={open} aria-label={open ? reason : `Hidden reason ${i + 1}`}
              initial={{ opacity: 0, scale: 0.6, rotate: (i % 2 ? 1 : -1) * 12 }} whileInView={{ opacity: 1, scale: 1, rotate: ((i % 5) - 2) * 1.6 }} viewport={{ once: true }}
              transition={{ type: "spring", bounce: 0.45 }} whileHover={{ y: -8, rotate: 0, scale: 1.04 }} whileTap={{ scale: 0.95 }}
              onClick={(e) => flip(i, e.currentTarget)}>
              <span className={`flip ${open ? "is-flipped" : ""}`}>
                <span className="flip-face"><Front shape={SHAPES[i % SHAPES.length]} color={color} n={i} /></span>
                <span className="flip-face flip-back rback" style={{ background: `linear-gradient(170deg, #fff 35%, ${color})` }}>
                  <Heart className="w-5 shrink-0" />
                  <span className={`rback-text ${size}`}>{reason}</span>
                </span>
              </span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
