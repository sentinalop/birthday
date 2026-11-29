import { motion } from "framer-motion";
import { useState } from "react";
import { config } from "../config";
import { useApp } from "../context/AppContext";
import PhotoLightbox, { type Origin } from "./PhotoLightbox";
import { Bow, Butterfly, Flower, Heart, Sparkle } from "./art/Art";
import { PhotoFrame, SectionTitle } from "./ui/ui";
import { rand } from "../lib/random";
import { fx } from "../lib/fx";
import { sfx } from "../lib/sound";

const STICKERS = [Heart, Flower, Bow, Sparkle, Butterfly];

export default function MemoryGallery() {
  const { progress, add } = useApp();
  const [open, setOpen] = useState<{ index: number; origin: Origin } | null>(null);
  const photos = config.photos;

  const show = (index: number, origin: Origin) => { add("photos", index); setOpen({ index, origin }); };

  return (
    <section className="mx-auto max-w-5xl">
      <SectionTitle title="Our Memories">Tap a photo to hold it a little closer.</SectionTitle>
      {!photos.length && <p className="empty">Add your photos in config.js and they will appear here.</p>}
      <div className="scrapbook">
        {photos.map((p, i) => {
          const tilt = (rand(i + 2) * 6 + 2) * (i % 2 ? 1 : -1);
          const Sticker = STICKERS[i % STICKERS.length];
          return (
            <motion.div key={i} className="scrap" style={{ marginTop: `${rand(i + 8) * 2.2}rem` }}
              initial={{ opacity: 0, y: 70, rotate: tilt * 3 }} whileInView={{ opacity: 1, y: 0, rotate: tilt }}
              viewport={{ once: true, margin: "0px 0px -40px" }} transition={{ type: "spring", bounce: 0.35, duration: 0.9, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -14, rotate: 0, scale: 1.07, zIndex: 5, transition: { type: "spring", bounce: 0.4, duration: 0.4 } }}>
              <button type="button" className="polaroid no-tap-fx" aria-label={`Open photo: ${p.caption}`}
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  sfx.flip(); fx.at(e.currentTarget, 14);
                  show(i, { x: r.left + r.width / 2 - window.innerWidth / 2, y: r.top + r.height / 2 - window.innerHeight / 2 });
                }}>
                <span className={`washi washi-${i % 4}`} />
                <PhotoFrame photo={p} index={i} />
                <span className="polaroid-caption">{p.caption}</span>
                {progress.photos.includes(i) && <Heart className="absolute bottom-2 right-2 w-4" />}
              </button>
              {i % 3 !== 2 && <Sticker className={`sticker-deco ${i % 2 ? "-left-4 bottom-6" : "-right-3 -top-4"}`} />}
            </motion.div>
          );
        })}
      </div>
      <PhotoLightbox open={open} onClose={() => setOpen(null)} onMove={(i) => show(i, { x: 0, y: 0 })} />
    </section>
  );
}
