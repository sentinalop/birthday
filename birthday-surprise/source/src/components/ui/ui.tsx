import { motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { Bow, Cupcake, Flower, Heart, Sparkle, Teddy, Cloud } from "../art/Art";
import { sfx } from "../../lib/sound";
import type { Photo } from "../../types";

export function LoveButton({ children, onClick, soft = false, className = "", disabled, silent }: {
  children: ReactNode; onClick: () => void; soft?: boolean; className?: string; disabled?: boolean; silent?: boolean;
}) {
  return (
    <motion.button type="button" disabled={disabled}
      className={`btn-love ${soft ? "btn-soft" : ""} ${className}`}
      whileHover={disabled ? undefined : { scale: 1.05, rotate: -1 }} whileTap={disabled ? undefined : { scale: 0.94 }}
      onClick={() => { if (!silent) sfx.click(); onClick(); }}>
      {children}
    </motion.button>
  );
}

export function SectionTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="mx-auto mb-8 max-w-2xl text-center">
      <motion.h1 className="script-title" initial={{ opacity: 0, y: 24, rotate: -3 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ type: "spring", bounce: 0.45, duration: 0.9 }}>
        {title}
      </motion.h1>
      <svg viewBox="0 0 200 16" className="mx-auto -mt-1 w-44" aria-hidden>
        <motion.path d="M4 9q24-11 48 0t48 0 48 0 48 0" fill="none" stroke="#ff9dbc" strokeWidth="3.5" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 0.25 }} />
      </svg>
      {children && <p className="mt-3 text-lg font-semibold text-plum/80">{children}</p>}
    </header>
  );
}

const ART = [Teddy, Flower, Heart, Cupcake, Bow, Cloud, Sparkle, Heart];
const WASH = [
  ["#ffd9e6", "#ffeef4"], ["#e4d9ff", "#f4efff"], ["#ffdfcc", "#fff2e9"], ["#d3eaff", "#eef7ff"],
  ["#fff0ad", "#fff9dc"], ["#ffd3ec", "#e9dcff"], ["#d9efff", "#fde4f2"], ["#ffe3d1", "#ffd9e6"],
];

/** Shows her photo, or a drawn placeholder card until you add one. */
export function PhotoFrame({ photo, index, big = false }: { photo: Photo; index: number; big?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (photo.src && !failed)
    return <img src={photo.src} alt={photo.caption} draggable={false} loading="lazy" onError={() => setFailed(true)}
      style={big ? undefined : { objectPosition: photo.focus }}
      className={big ? "block max-h-[60vh] w-auto max-w-full object-contain" : "block aspect-[4/5] w-full object-cover"} />;
  const Doodle = ART[index % ART.length];
  const [a, b] = WASH[index % WASH.length];
  return (
    <div className={`placeholder-photo ${big ? "w-[min(68vw,22rem,44vh)]" : "w-full"}`} style={{ background: `linear-gradient(150deg, ${a}, ${b})` }}>
      <Sparkle className="absolute left-[10%] top-[9%] w-5" color="#fff" />
      <Heart className="absolute right-[11%] top-[14%] w-5 rotate-12" color="#fff" />
      <Sparkle className="absolute bottom-[26%] right-[16%] w-3" color="#ffd45e" />
      <Doodle className="w-[48%] drop-shadow-sm" color={["#ff9fc0", "#c3acff", "#ffab8c", "#93c9ff"][index % 4]} />
      <span className="font-note text-center text-[0.95rem] leading-tight text-plum/70">
        {failed ? <>Can't find<br />{photo.src}</> : <>Your photo<br />goes here</>}
      </span>
    </div>
  );
}
