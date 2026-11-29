import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { config } from "../config";
import { useApp } from "../context/AppContext";
import { Bow, Flower, Heart, Sparkle, Teddy } from "./art/Art";
import { LoveButton } from "./ui/ui";
import { fx } from "../lib/fx";
import { sfx } from "../lib/sound";

const BALLOONS = [
  { side: "left", x: 0, y: 27, c: "#ff9fc0", s: 1 }, { side: "left", x: 9, y: 47, c: "#cbb5ff", s: 0.8 },
  { side: "left", x: 1, y: 70, c: "#ffd76a", s: 0.7 }, { side: "right", x: 1, y: 30, c: "#a8d4ff", s: 0.92 },
  { side: "right", x: 8, y: 51, c: "#ffb89a", s: 0.78 }, { side: "right", x: 0, y: 74, c: "#ff9fc0", s: 0.66 },
] as const;

function Balloons() {
  const [popped, setPopped] = useState<number[]>([]);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {BALLOONS.map((b, i) => (
        <AnimatePresence key={i}>
          {!popped.includes(i) && (
            <motion.button type="button" aria-label="Pop this balloon" className="balloon no-tap-fx"
              style={{ [b.side]: `${b.x}%`, top: `${b.y}%`, "--s": b.s }}
              initial={{ y: 500, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ scale: 1.6, opacity: 0, transition: { duration: 0.15 } }}
              transition={{ type: "spring", bounce: 0.2, duration: 2, delay: i * 0.15 }}
              onClick={(e) => {
                sfx.pop(); fx.at(e.currentTarget, 14); setPopped((p) => [...p, i]);
                timers.current.push(window.setTimeout(() => setPopped((p) => p.filter((n) => n !== i)), 5000));
              }}>
              <span className="balloon-bob" style={{ animationDelay: `${-i * 0.8}s` }}>
                <svg viewBox="0 0 60 120" aria-hidden>
                  <path d="M30 76q-9 12 1 22t-2 20" stroke="#b987a8" strokeWidth="1.5" fill="none" />
                  <ellipse cx="30" cy="38" rx="28" ry="36" fill={b.c} />
                  <path d="M25 79l5-6 5 6z" fill={b.c} />
                  <ellipse cx="19" cy="24" rx="6" ry="11" fill="#fff" opacity=".6" transform="rotate(28 19 24)" />
                </svg>
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      ))}
    </div>
  );
}

function Cake({ out, onBlow }: { out: boolean[]; onBlow: (i: number, el: Element) => void }) {
  const n = out.length;
  return (
    <div className="cake">
      <div className="candles">
        {out.map((isOut, i) => (
          <button key={i} type="button" className="candle no-tap-fx" disabled={isOut}
            style={{ marginBottom: `${Math.sin((i / Math.max(n - 1, 1)) * Math.PI) * 10}px` }}
            aria-label={isOut ? `Candle ${i + 1}, blown out` : `Blow out candle ${i + 1}`} onClick={(e) => onBlow(i, e.currentTarget)}>
            <span className="flame-spot">
              {isOut ? <span className="smoke" /> : <span className="flame" style={{ animationDelay: `${-i * 0.17}s` }} />}
            </span>
            <span className="wax" style={{ "--wax": ["#ff9fc0", "#bda4fa", "#8fc8ff", "#ffcf4d", "#ffab8c"][i % 5] }} />
          </button>
        ))}
      </div>
      <svg viewBox="0 0 320 250" className="block w-full" role="img" aria-label="A three layer birthday cake">
        <ellipse cx="160" cy="232" rx="156" ry="16" fill="#fff" />
        <ellipse cx="160" cy="236" rx="140" ry="12" fill="#e9defc" />
        {[
          { x: 36, y: 148, w: 248, h: 84, body: "#d9caff", ice: "#fff" },
          { x: 66, y: 78, w: 188, h: 74, body: "#ffc4d8", ice: "#fff6d2" },
          { x: 98, y: 16, w: 124, h: 66, body: "#ffe0c9", ice: "#ff9fc0" },
        ].map((t, k) => (
          <motion.g key={k} initial={{ y: -240, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", bounce: 0.4, delay: 0.25 + k * 0.22, duration: 0.9 }}>
            <rect x={t.x} y={t.y} width={t.w} height={t.h} rx="18" fill={t.body} />
            <path fill={t.ice} d={`M${t.x} ${t.y + 18}q0-18 18-18h${t.w - 36}q18 0 18 18v6 ` +
              Array.from({ length: 6 }, (_, j) => `q${-t.w / 12} ${j % 2 ? 34 : 16} ${-t.w / 6} 0`).join(" ") + "z"} />
            {Array.from({ length: 5 - k }, (_, j) => {
              const cx = t.x + ((j + 0.5) * t.w) / (5 - k), cy = t.y + t.h - 22;
              return k === 1
                ? <circle key={j} cx={cx} cy={cy + 4} r="7" fill="#fff" />
                : <path key={j} transform={`translate(${cx - 9} ${cy - 5}) scale(.18)`} d="M50 90C20 70 4 52 4 31 4 16 15 6 29 6c9 0 17 5 21 13C54 11 62 6 71 6c14 0 25 10 25 25 0 21-16 39-46 59z" fill={k ? "#fff" : "#ff86ad"} />;
            })}
          </motion.g>
        ))}
      </svg>
    </div>
  );
}

const niceDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return y && m && d ? new Date(y, m - 1, d).toLocaleDateString(undefined, { day: "numeric", month: "long" }) : "";
};

export default function BirthdayHero() {
  const { go } = useApp();
  const b = config.birthday;
  const total = Math.max(1, Math.min(9, Math.round(b.candles) || 5));
  const [out, setOut] = useState<boolean[]>(() => Array(total).fill(false));
  const wished = out.every(Boolean);
  const left = out.filter((v) => !v).length;

  useEffect(() => { const t = setTimeout(() => fx.confetti(70), 500); return () => clearTimeout(t); }, []);

  const blow = (i: number, el: Element) => {
    const next = out.map((v, j) => v || j === i);
    setOut(next); sfx.blow();
    const r = el.getBoundingClientRect(); fx.sparkles(r.left + r.width / 2, r.top, 8, 24);
    if (next.every(Boolean)) { setTimeout(() => { sfx.win(); fx.confetti(150); }, 350); }
  };
  const date = niceDate(b.date);

  return (
    <section className="hero relative mx-auto flex max-w-6xl flex-col items-center">
      <Balloons />
      <svg viewBox="0 0 600 70" className="bunting" aria-hidden preserveAspectRatio="xMidYMin meet">
        <path d="M0 8q300 66 600 0" fill="none" stroke="#c98fb4" strokeWidth="2" />
        {Array.from({ length: 13 }, (_, i) => {
          const t = (i + 0.5) / 13, x = t * 600, y = 8 + 132 * t * (1 - t);
          return <path key={i} className="flag" style={{ animationDelay: `${-i * 0.25}s` }} d={`M${x - 17} ${y - 2}h34l-17 32z`} fill={["#ff9fc0", "#cbb5ff", "#ffd76a", "#a8d4ff", "#ffb89a"][i % 5]} stroke="#fff" strokeWidth="2" />;
        })}
      </svg>

      <motion.h1 className="script-hero relative z-10 text-center" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", bounce: 0.5, duration: 1.1 }}>
        {b.heading}
      </motion.h1>
      <p className="relative z-10 mt-2 text-center text-xl font-bold text-plum sm:text-2xl">{b.subheading}</p>
      {date && <p className="date-tag relative z-10">{date}</p>}

      <div className="pass relative z-10 mt-2 flex w-full items-end justify-center">
        <motion.div className="teddy-spot" initial={{ x: -120, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1, type: "spring" }}>
          <button type="button" aria-label="Hug the teddy bear" className="no-tap-fx block w-full transition-transform hover:-rotate-3 active:scale-90"
            onClick={(e) => { sfx.collect(); fx.at(e.currentTarget, 18); }}>
            <Teddy hat wave className="w-full" />
          </button>
        </motion.div>
        <Cake out={out} onBlow={blow} />
        <div className="deco-spot" aria-hidden>
          <Flower className="sway w-16" />
          <Bow className="w-20 -rotate-12" color="#bda4fa" />
        </div>
      </div>

      <div className="relative z-10 mt-4 flex min-h-12 flex-wrap items-center justify-center gap-3 text-center" aria-live="polite">
        {wished ? (
          <motion.p className="sticker-note" initial={{ scale: 0 }} animate={{ scale: 1, rotate: -2 }} transition={{ type: "spring", bounce: 0.6 }}>
            {b.wishMessage}
            <button type="button" className="ml-3 text-base underline decoration-wavy underline-offset-4" onClick={() => { sfx.click(); setOut(Array(total).fill(false)); }}>Light them again</button>
          </motion.p>
        ) : (
          <p className="font-note text-xl text-plum">Tap each flame to blow it out. {left} left</p>
        )}
      </div>

      <LoveButton className="relative z-10 mt-3" onClick={() => go("map")}>{b.button}</LoveButton>

      <motion.div className="love-note relative z-10" initial={{ opacity: 0, y: 30, rotate: 4 }} animate={{ opacity: 1, y: 0, rotate: -1.5 }} transition={{ delay: 1.2 }}>
        <span className="tape" />
        <p>{b.message}</p>
        <Heart className="absolute -bottom-3 -right-2 w-9 rotate-12" />
        <Sparkle className="twinkle absolute -left-4 -top-3 w-7" />
      </motion.div>

    </section>
  );
}
