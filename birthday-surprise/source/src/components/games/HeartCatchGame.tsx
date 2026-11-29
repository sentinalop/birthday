import { useCallback, useEffect, useRef, useState } from "react";
import { config } from "../../config";
import { useApp } from "../../context/AppContext";
import { Cloud, Heart, Teddy } from "../art/Art";
import { LoveButton } from "../ui/ui";
import GameShell, { Victory } from "./GameShell";
import { fx } from "../../lib/fx";
import { sfx } from "../../lib/sound";

interface Falling { id: number; x: number; size: number; time: number; color: string; sway: number }
interface Pop { id: number; x: number; y: number }
const COLORS = ["#ff6f9f", "#ff9dbc", "#c79bff", "#ff9f7a", "#f56cc0"];

export default function HeartCatchGame() {
  const { add } = useApp();
  const rules = config.games.heartCatch;
  const length = Math.max(5, rules.seconds || 30);
  const [state, setState] = useState<"ready" | "playing" | "over">("ready");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [left, setLeft] = useState(length);
  const [hearts, setHearts] = useState<Falling[]>([]);
  const [pops, setPops] = useState<Pop[]>([]);
  const arena = useRef<HTMLDivElement>(null);
  const id = useRef(0);
  const caught = useRef(new Set<number>());

  useEffect(() => {
    if (state !== "playing") return;
    let remaining = length * 1000, sinceSpawn = 999, last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now(), dt = Math.min(now - last, 250); last = now;
      if (document.hidden) return;
      remaining -= dt; sinceSpawn += dt;
      setLeft(Math.max(0, Math.ceil(remaining / 1000)));
      const rush = 1 - remaining / (length * 1000); // gets a little busier towards the end
      if (sinceSpawn > 620 - rush * 260) {
        sinceSpawn = 0;
        const heart: Falling = { id: ++id.current, x: 3 + Math.random() * 80, size: 46 + Math.random() * 26, time: 3.9 - rush * 1.2 + Math.random(), color: COLORS[id.current % COLORS.length], sway: (Math.random() - 0.5) * 70 };
        setHearts((h) => [...h, heart]);
      }
      if (remaining <= 0) setState("over");
    }, 100);
    return () => clearInterval(timer);
  }, [state, length]);

  useEffect(() => {
    if (state !== "over") return;
    setHearts([]); add("games", "hearts"); setBest((b) => Math.max(b, score));
    sfx.win(); fx.confetti(120);
  }, [state]); // eslint-disable-line react-hooks/exhaustive-deps

  const start = () => { setScore(0); setLeft(length); setHearts([]); setPops([]); caught.current.clear(); setState("playing"); };

  const grab = useCallback((heart: Falling, el: HTMLElement) => {
    if (caught.current.has(heart.id)) return;
    caught.current.add(heart.id);
    const r = el.getBoundingClientRect(), a = arena.current!.getBoundingClientRect();
    sfx.collect(); fx.hearts(r.left + r.width / 2, r.top + r.height / 2, 8, 0.7);
    setPops((p) => [...p.slice(-6), { id: heart.id, x: r.left - a.left + r.width / 2, y: r.top - a.top }]);
    setScore((s) => s + 1);
    setHearts((h) => h.filter((v) => v.id !== heart.id));
  }, []);

  const message = score >= rules.highScoreFrom ? rules.highScore : score >= rules.midScoreFrom ? rules.midScore : rules.lowScore;

  return (
    <GameShell title="Catch the Hearts" intro={`Tap the falling hearts. You have ${length} seconds.`}>
      {state === "over" ? (
        <Victory title="You win!" score={`${score} ${score === 1 ? "heart" : "hearts"} caught`} text={message} onAgain={start} />
      ) : (
        <>
          <div className="mb-3 flex justify-center gap-3" aria-live="off">
            <span className="stat">Score <b data-testid="score">{score}</b></span>
            <span className={`stat ${state === "playing" && left <= 5 ? "stat-hurry" : ""}`}>Time <b>{left}s</b></span>
            {best > 0 && <span className="stat">Best <b>{best}</b></span>}
          </div>
          <div ref={arena} className="arena no-tap-fx">
            <Cloud className="absolute -left-8 -top-5 w-48 opacity-90" />
            <Cloud className="absolute -right-10 -top-7 w-56 opacity-90" />
            {hearts.map((h) => (
              <button key={h.id} type="button" className="falling" aria-label="Catch heart"
                style={{ left: `${h.x}%`, width: h.size, height: h.size, animationDuration: `${h.time}s`, "--sway": `${h.sway}px` }}
                onPointerDown={(e) => grab(h, e.currentTarget)} onClick={(e) => grab(h, e.currentTarget)}
                onAnimationEnd={() => setHearts((list) => list.filter((v) => v.id !== h.id))}>
                <Heart color={h.color} className="w-full" />
              </button>
            ))}
            {pops.map((p) => <span key={p.id} className="plus-one" style={{ left: p.x, top: p.y }}>+1</span>)}
            <Teddy className="absolute bottom-0 left-1/2 w-24 -translate-x-1/2" wave />
            {state === "ready" && (
              <div className="absolute inset-0 grid place-items-center bg-white/40">
                <LoveButton onClick={start}>Start catching</LoveButton>
              </div>
            )}
          </div>
        </>
      )}
    </GameShell>
  );
}
