import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { config } from "../../config";
import { useApp } from "../../context/AppContext";
import { Bow, Heart, Sparkle } from "../art/Art";
import { LoveButton } from "../ui/ui";
import GameShell from "./GameShell";
import { rand } from "../../lib/random";
import { fx } from "../../lib/fx";
import { sfx } from "../../lib/sound";

const REVEAL_AT = 0.5;

function paintFoil(canvas: HTMLCanvasElement) {
  const { width, height } = canvas.getBoundingClientRect();
  const d = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * d); canvas.height = Math.round(height * d);
  const c = canvas.getContext("2d", { willReadFrequently: true })!;
  c.setTransform(d, 0, 0, d, 0, 0);
  const g = c.createLinearGradient(0, 0, width, height);
  ["#ffb3cd", "#d3bfff", "#aed8ff", "#ffe79a", "#ffc2a6"].forEach((color, i) => g.addColorStop(i / 4, color));
  c.fillStyle = g; c.fillRect(0, 0, width, height);
  for (let i = 0; i < 150; i++) {
    c.fillStyle = `rgba(255,255,255,${0.25 + rand(i) * 0.65})`;
    c.beginPath(); c.arc(rand(i + 1) * width, rand(i + 2) * height, rand(i + 3) * 2.8 + 0.5, 0, Math.PI * 2); c.fill();
  }
  c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#5a2f57";
  c.font = '40px "Gochi Hand", cursive'; c.fillText("Scratch me!", width / 2, height / 2 - 14);
  c.font = '700 15px "Nunito Variable", sans-serif'; c.fillText("Use your finger or mouse", width / 2, height / 2 + 24);
}

export default function ScratchCard() {
  const { add } = useApp();
  const text = config.games.scratch;
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const touched = useRef(false);
  const checked = useRef(0);
  const soundAt = useRef(0);
  const done = useRef(false);
  const [revealed, setRevealed] = useState(false);
  const [percent, setPercent] = useState(0);
  const [card, setCard] = useState(0);

  useEffect(() => {
    const el = canvas.current!;
    done.current = false; touched.current = false;
    const paint = () => { if (!touched.current) paintFoil(el); };
    paint();
    void document.fonts?.ready.then(paint);
    const observer = new ResizeObserver(paint);
    observer.observe(el);
    return () => observer.disconnect();
  }, [card]);

  const reveal = () => {
    if (done.current) return;
    done.current = true; setRevealed(true); add("games", "scratch");
    sfx.reveal(); fx.confetti(140); fx.at(canvas.current, 40);
    setTimeout(() => sfx.confetti(), 300);
  };

  const measure = () => {
    const el = canvas.current!;
    const { data } = el.getContext("2d")!.getImageData(0, 0, el.width, el.height);
    let clear = 0, total = 0;
    for (let i = 3; i < data.length; i += 4 * 23) { total++; if (data[i] < 40) clear++; }
    const ratio = clear / total;
    setPercent(Math.round(ratio * 100));
    if (ratio >= REVEAL_AT) reveal();
  };

  const scratch = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (done.current) return;
    const el = canvas.current!, r = el.getBoundingClientRect();
    const p = { x: e.clientX - r.left, y: e.clientY - r.top };
    const c = el.getContext("2d")!;
    touched.current = true;
    c.globalCompositeOperation = "destination-out";
    c.lineWidth = Math.max(34, r.width * 0.11); c.lineCap = "round"; c.lineJoin = "round";
    const from = last.current ?? p;
    c.beginPath(); c.moveTo(from.x, from.y); c.lineTo(p.x + 0.1, p.y + 0.1); c.stroke();
    last.current = p;
    if (e.timeStamp - soundAt.current > 90) { soundAt.current = e.timeStamp; sfx.scratch(); fx.sparkles(e.clientX, e.clientY, 2, 14); }
    if (e.timeStamp - checked.current > 130) { checked.current = e.timeStamp; measure(); }
  };
  const lift = () => { if (last.current && !done.current) measure(); last.current = null; };

  return (
    <GameShell title="Scratch to Reveal" intro="Rub away the glitter. Halfway is enough to open it.">
      <div className="scratch-frame">
        <Bow className="absolute -top-7 left-1/2 z-10 w-20 -translate-x-1/2" />
        <div className="scratch-window">
          <div className="scratch-prize" aria-hidden={!revealed}>
            <motion.div key={String(revealed)} initial={revealed ? { scale: 0.7 } : false} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.6 }}>
              <h2 className="font-script text-4xl text-berry">{text.title}</h2>
              <p className="mt-2 font-note text-[clamp(1.3rem,5.5vw,1.8rem)] leading-tight text-plum">{text.message}</p>
              <p className="mt-2 text-sm font-bold text-plum/60">{text.small}</p>
            </motion.div>
            <Heart className="absolute left-3 top-3 w-7 -rotate-12" /><Sparkle className="twinkle absolute bottom-3 right-3 w-8" />
          </div>
          <canvas key={card} ref={canvas} className={`scratch-canvas no-tap-fx ${revealed ? "is-gone" : ""}`} aria-label="Scratch card surface"
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); last.current = null; scratch(e); }}
            onPointerMove={(e) => { if (last.current) scratch(e); }} onPointerUp={lift} onPointerCancel={lift} />
        </div>
      </div>
      <div className="mt-5 min-h-14" aria-live="polite">
        {revealed ? (
          <LoveButton soft onClick={() => { setRevealed(false); setPercent(0); setCard((n) => n + 1); }}>Cover it again</LoveButton>
        ) : (
          <>
            <p className="font-bold text-plum">Scratched {percent}%. Opens at 50%.</p>
            <button type="button" className="mt-1 text-sm font-semibold text-plum/60 underline" onClick={reveal}>Can't scratch? Reveal it</button>
          </>
        )}
      </div>
    </GameShell>
  );
}
