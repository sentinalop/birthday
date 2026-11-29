/* One lightweight canvas for every particle: hearts, sparkles and confetti.
   The animation loop stops whenever there is nothing left to draw. */
type Kind = "heart" | "spark" | "confetti";
interface P { x: number; y: number; vx: number; vy: number; g: number; size: number; rot: number; vr: number; life: number; max: number; color: string; kind: Kind }

const COLORS = ["#ff8fb5", "#ffb3cf", "#c3acff", "#9fd0ff", "#ffc09a", "#ffe27a", "#ffffff"];
const HEARTS = ["#ff6f9f", "#ff9dbf", "#f58bd0", "#c79bff"];
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const between = (a: number, b: number) => a + Math.random() * (b - a);
const calm = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

let canvas: HTMLCanvasElement | null = null;
let items: P[] = [];
let frame = 0;
let last = 0;
let heartPath: Path2D;

export function attachCanvas(el: HTMLCanvasElement) {
  canvas = el;
  heartPath = new Path2D("M0 .75C-.6 .35-1 0-1-.4-1-.75-.72-.95-.45-.95-.23-.95-.07-.82 0-.65 .07-.82 .23-.95 .45-.95 .72-.95 1-.75 1-.4 1 0 .6 .35 0 .75Z");
  const resize = () => {
    const d = Math.min(window.devicePixelRatio || 1, 2);
    el.width = window.innerWidth * d; el.height = window.innerHeight * d;
    el.getContext("2d")?.setTransform(d, 0, 0, d, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);
  return () => { window.removeEventListener("resize", resize); cancelAnimationFrame(frame); frame = 0; items = []; canvas = null; };
}

function spawn(p: Partial<P> & { x: number; y: number; kind: Kind }) {
  if (!canvas || items.length > 520) return;
  const max = p.max ?? 1.2;
  items.push({ vx: 0, vy: 0, g: 0, size: 8, rot: 0, vr: 0, color: pick(COLORS), life: max, max, ...p });
  if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); }
}

function tick(now: number) {
  const c = canvas?.getContext("2d");
  if (!c) { frame = 0; return; }
  const dt = Math.min((now - last) / 1000, 0.05); last = now;
  c.clearRect(0, 0, window.innerWidth, window.innerHeight);
  items = items.filter((p) => (p.life -= dt) > 0 && p.y < window.innerHeight + 40);
  for (const p of items) {
    p.vy += p.g * dt; p.vx *= 1 - dt * 1.1;
    if (p.kind === "confetti") p.vy = Math.min(p.vy, 190);
    p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
    c.save();
    c.globalAlpha = Math.min(1, (p.life / p.max) * 2);
    c.translate(p.x, p.y); c.rotate(p.rot); c.fillStyle = p.color;
    if (p.kind === "heart") { c.scale(p.size, p.size); c.fill(heartPath); }
    else if (p.kind === "confetti") c.fillRect(-p.size / 2, -p.size / 4, p.size, (p.size / 2) * Math.abs(Math.cos(p.rot * 2)) + 1);
    else {
      const s = p.size * (0.5 + 0.5 * (p.life / p.max));
      c.beginPath(); c.moveTo(0, -s);
      c.quadraticCurveTo(0, 0, s, 0); c.quadraticCurveTo(0, 0, 0, s);
      c.quadraticCurveTo(0, 0, -s, 0); c.quadraticCurveTo(0, 0, 0, -s); c.fill();
    }
    c.restore();
  }
  frame = items.length ? requestAnimationFrame(tick) : 0;
  if (!items.length) c.clearRect(0, 0, window.innerWidth, window.innerHeight);
}

export const fx = {
  hearts(x: number, y: number, count = 12, power = 1) {
    for (let i = 0; i < (calm() ? 4 : count); i++) {
      const a = between(0, Math.PI * 2), s = between(50, 230) * power;
      spawn({ x, y, kind: "heart", vx: Math.cos(a) * s, vy: Math.sin(a) * s - 90, g: 160, size: between(6, 13), rot: between(-0.5, 0.5), vr: between(-1, 1), color: pick(HEARTS), max: between(0.8, 1.6) });
    }
  },
  floatUp(x: number, y: number, count = 8) {
    for (let i = 0; i < (calm() ? 3 : count); i++)
      spawn({ x: x + between(-50, 50), y: y + between(-20, 30), kind: "heart", vx: between(-30, 30), vy: between(-150, -60), size: between(7, 14), rot: between(-0.4, 0.4), color: pick(HEARTS), max: between(1.1, 2.1) });
  },
  sparkles(x: number, y: number, count = 14, spread = 90) {
    for (let i = 0; i < (calm() ? 4 : count); i++)
      spawn({ x: x + between(-spread, spread), y: y + between(-spread, spread), kind: "spark", vy: between(-35, 10), size: between(4, 11), color: pick(["#ffffff", "#ffd75e", "#ffb3cf", "#c3acff"]), max: between(0.6, 1.4) });
  },
  trail(x: number, y: number) {
    if (calm()) return;
    const heart = Math.random() > 0.5;
    spawn({ x: x + between(-5, 5), y: y + between(4, 14), kind: heart ? "heart" : "spark", vy: between(15, 50), vx: between(-20, 20), size: between(3, 6), color: pick(HEARTS.concat("#ffd75e")), max: 0.7 });
  },
  confetti(amount = 120) {
    if (calm()) amount = 24;
    const w = window.innerWidth, h = window.innerHeight;
    for (let i = 0; i < amount; i++) {
      const left = i % 2 === 0;
      spawn({ x: left ? -10 : w + 10, y: h * between(0.45, 0.8), kind: i % 6 === 0 ? "heart" : "confetti", vx: (left ? 1 : -1) * between(80, w * 1.1), vy: between(-h * 0.95, -h * 0.25), g: 520, size: between(7, 13), rot: between(0, 6), vr: between(-7, 7), max: between(2.2, 3.8) });
    }
  },
  /** Burst from the middle of an element. */
  at(el: Element | null, count = 14) {
    if (!el) return;
    const r = el.getBoundingClientRect();
    this.hearts(r.left + r.width / 2, r.top + r.height / 2, count);
  },
};
