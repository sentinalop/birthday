import { useEffect, useRef } from "react";
import { Bow, Butterfly, Cloud, Flower, Heart, Sparkle } from "./art/Art";
import { rand } from "../lib/random";
import { attachCanvas, fx } from "../lib/fx";

/** The living sky behind every screen, with gentle parallax on pointer and scroll. */
export default function FloatingDecorations({ night = false }: { night?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0, x = 0, y = 0;
    const apply = () => {
      frame = 0;
      const s = ref.current?.style;
      s?.setProperty("--px", x.toFixed(3)); s?.setProperty("--py", y.toFixed(3));
      s?.setProperty("--sy", String(Math.min(window.scrollY, 2400)));
    };
    const queue = () => { frame ||= requestAnimationFrame(apply); };
    const move = (e: PointerEvent) => {
      x = e.clientX / window.innerWidth - 0.5; y = e.clientY / window.innerHeight - 0.5; queue();
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", queue, { passive: true });
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("scroll", queue); cancelAnimationFrame(frame); };
  }, []);

  return (
    <div ref={ref} className={`sky ${night ? "sky-night" : ""}`} aria-hidden>
      <div className="sky-dusk" />
      <div className="layer layer-far">
        {Array.from({ length: 22 }, (_, i) => (
          <Sparkle key={i} className="twinkle" color={i % 3 ? "#ffffff" : "#ffd96b"}
            style={{ left: `${rand(i) * 98}%`, top: `${rand(i + 40) * 92}%`, width: 7 + rand(i + 9) * 13, animationDelay: `${-rand(i + 3) * 5}s`, animationDuration: `${2.5 + rand(i + 5) * 3}s` }} />
        ))}
      </div>
      <div className="layer layer-mid">
        {[[6, 150, 80, 0], [24, 220, 120, -40], [52, 120, 95, -70], [72, 180, 140, -20], [88, 260, 170, -110]].map(([top, w, dur, delay]) => (
          <Cloud key={top} className="drift" style={{ top: `${top}%`, width: w, animationDuration: `${dur}s`, animationDelay: `${delay}s` }} />
        ))}
      </div>
      <div className="layer layer-near">
        {Array.from({ length: 12 }, (_, i) => (
          <Heart key={i} className="rise" color={["#ff9dbc", "#cdb7ff", "#ffbfa3", "#ff7fa9"][i % 4]}
            style={{ left: `${rand(i + 70) * 96}%`, width: 10 + rand(i + 71) * 18, animationDuration: `${13 + rand(i + 72) * 14}s`, animationDelay: `${-rand(i + 73) * 26}s` }} />
        ))}
        <div className="flutter flutter-a"><Butterfly className="w-11" /></div>
        <div className="flutter flutter-b"><Butterfly className="w-8" color="#a9d6ff" /></div>
        <div className="flutter flutter-c"><Butterfly className="w-9" color="#ffd08a" /></div>
      </div>
      <div className="meadow">
        {Array.from({ length: 9 }, (_, i) => {
          const left = i < 5 ? i * 4.2 - 1 : 100 - (i - 4) * 4.6;
          return <Flower key={i} className="sway" color={["#ffb4cd", "#d4c2ff", "#ffc7a8", "#bfe0ff"][i % 4]}
            style={{ left: `${left}%`, width: 30 + rand(i + 11) * 34, animationDelay: `${-rand(i) * 4}s` }} />;
        })}
      </div>
      <Bow className="corner-bow" color="#ffa9c6" />
    </div>
  );
}

/** Particle canvas, heart trail behind the mouse and tiny bursts on tap. */
export function CursorMagic() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const detach = attachCanvas(canvas.current!);
    let lastTrail = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.timeStamp - lastTrail < 55) return;
      lastTrail = e.timeStamp; fx.trail(e.clientX, e.clientY);
    };
    const down = (e: PointerEvent) => {
      if ((e.target as Element).closest?.(".no-tap-fx")) return;
      fx.hearts(e.clientX, e.clientY, 4, 0.45);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerdown", down); detach(); };
  }, []);
  return <canvas ref={canvas} className="pointer-events-none fixed inset-0 z-[90] h-full w-full" aria-hidden />;
}
