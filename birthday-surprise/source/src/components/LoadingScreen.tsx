import { motion } from "framer-motion";
import { useEffect } from "react";
import { HEART_D, Sparkle } from "./art/Art";

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    let alive = true;
    const wait = new Promise((r) => setTimeout(r, 1800));
    const fonts = Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 2500))]);
    void Promise.all([wait, fonts]).then(() => alive && onDone());
    return () => { alive = false; };
  }, [onDone]);
  return (
    <motion.div className="fixed inset-0 z-50 grid place-content-center justify-items-center gap-4" exit={{ opacity: 0, scale: 1.15 }} transition={{ duration: 0.5 }} role="status">
      <motion.div className="relative w-32" animate={{ scale: [1, 1.09, 1] }} transition={{ repeat: Infinity, duration: 1 }}>
        <svg viewBox="0 0 100 96" className="w-full overflow-visible drop-shadow-[0_8px_20px_rgba(236,106,156,.45)]">
          <defs><clipPath id="fill-heart"><path d={HEART_D} /></clipPath></defs>
          <path d={HEART_D} fill="#fff" />
          <g clipPath="url(#fill-heart)">
            <motion.rect x="0" width="100" height="100" fill="#ff86ad" initial={{ y: 96 }} animate={{ y: 0 }} transition={{ duration: 1.7, ease: "easeInOut" }} />
          </g>
          <path d={HEART_D} fill="none" stroke="#fff" strokeWidth="5" />
        </svg>
        <Sparkle className="twinkle absolute -right-5 -top-2 w-7" />
        <Sparkle className="twinkle absolute -left-6 bottom-3 w-5" color="#fff" />
      </motion.div>
      <p className="font-note text-2xl text-plum">Wrapping your surprise…</p>
    </motion.div>
  );
}
