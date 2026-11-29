import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { config } from "../config";
import { PhotoFrame } from "./ui/ui";
import { fx } from "../lib/fx";
import { sfx } from "../lib/sound";

export interface Origin { x: number; y: number }

export default function PhotoLightbox({ open, onClose, onMove }: {
  open: { index: number; origin: Origin } | null; onClose: () => void; onMove: (index: number) => void;
}) {
  const photos = config.photos;
  const [direction, setDirection] = useState(0);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const isOpen = open !== null;
  const index = open?.index ?? 0;

  const move = (d: number) => { sfx.flip(); setDirection(d); onMove((index + d + photos.length) % photos.length); };
  const close = () => { sfx.click(); setDirection(0); onClose(); };
  const handlers = useRef({ move, close });
  handlers.current = { move, close };

  useEffect(() => {
    if (!isOpen) return;
    const returnTo = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus({ preventScroll: true });
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") handlers.current.close();
      if (e.key === "ArrowRight") handlers.current.move(1);
      if (e.key === "ArrowLeft") handlers.current.move(-1);
      if (e.key === "Tab") {
        const buttons = [...(dialog.current?.querySelectorAll("button") ?? [])];
        const at = buttons.indexOf(document.activeElement as HTMLButtonElement);
        e.preventDefault(); buttons[(at + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length]?.focus();
      }
    };
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = ""; returnTo?.focus({ preventScroll: true }); };
  }, [isOpen]);

  const photo = photos[index];
  return createPortal(
    <AnimatePresence>
      {open && photo && (
        <motion.div ref={dialog} className="lightbox" role="dialog" aria-modal="true" aria-label={photo.caption}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.35 } }} onClick={close}>
          <motion.div className="relative" initial={{ scale: 0.3, x: open.origin.x, y: open.origin.y, rotate: -10 }}
            animate={{ scale: 1, x: 0, y: 0, rotate: 0 }} exit={{ scale: 0.35, x: open.origin.x, y: open.origin.y, rotate: 10 }}
            transition={{ type: "spring", bounce: 0.28, duration: 0.65 }} onClick={(e) => e.stopPropagation()}>
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              <motion.figure key={index} className="polaroid polaroid-big no-tap-fx" custom={direction}
                variants={{ in: (d: number) => ({ x: d * 160, opacity: 0, rotate: d * 8 }), mid: { x: 0, opacity: 1, rotate: -1 }, out: (d: number) => ({ x: d * -160, opacity: 0, rotate: d * -8 }) }}
                initial="in" animate="mid" exit="out" transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.5}
                onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 70) move(info.offset.x < 0 ? 1 : -1); }}
                onTap={(e) => { const p = e as PointerEvent; fx.hearts(p.clientX, p.clientY, 10); sfx.collect(); }}>
                <PhotoFrame photo={photo} index={index} big />
                <figcaption>
                  <span className="polaroid-caption">{photo.caption}</span>
                  {photo.note && <span className="block text-sm font-semibold text-plum/70">{photo.note}</span>}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </motion.div>
          <motion.button ref={closeBtn} type="button" className="round-btn lightbox-close" aria-label="Close photo" whileHover={{ rotate: 90, scale: 1.1 }} whileTap={{ scale: 0.8 }} onClick={(e) => { e.stopPropagation(); close(); }}><X strokeWidth={3} /></motion.button>
          {photos.length > 1 && (
            <div className="lightbox-nav" onClick={(e) => e.stopPropagation()}>
              <button type="button" className="round-btn" aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft strokeWidth={3} /></button>
              <span className="chip tabular-nums">{index + 1} of {photos.length}</span>
              <button type="button" className="round-btn" aria-label="Next photo" onClick={() => move(1)}><ChevronRight strokeWidth={3} /></button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
