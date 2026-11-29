import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { useApp, type GameId } from "../../context/AppContext";
import { Cupcake, GiftBox, Heart, Teddy } from "../art/Art";
import { SectionTitle } from "../ui/ui";

export const GAMES: { id: GameId; title: string; text: string; color: string; art: ReactNode }[] = [
  { id: "hearts", title: "Catch the Hearts", text: "Hearts are raining. Grab as many as you can.", color: "#ffd0e0", art: <Heart className="heart-beat w-16" /> },
  { id: "match", title: "Memory Match", text: "Find every pair with the fewest moves.", color: "#cfe9ff", art: <Teddy className="w-20" /> },
  { id: "quiz", title: "How Well Do You Know Us?", text: "A very serious quiz about the two of us.", color: "#dfd2ff", art: <Cupcake className="bob w-16" /> },
  { id: "scratch", title: "Scratch to Reveal", text: "Something is hiding under the glitter.", color: "#fff0a8", art: <GiftBox className="bob w-20" /> },
];

export default function GameHub() {
  const { go, progress } = useApp();
  return (
    <section className="mx-auto max-w-4xl">
      <SectionTitle title="Little Games">Pick a cartridge and press play.</SectionTitle>
      <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
        {GAMES.map((g, i) => (
          <motion.button key={g.id} type="button" className="cartridge" style={{ background: g.color }}
            initial={{ opacity: 0, y: 40, rotate: i % 2 ? 5 : -5 }} animate={{ opacity: 1, y: 0, rotate: i % 2 ? 1.2 : -1.2 }} transition={{ delay: i * 0.1, type: "spring", bounce: 0.45 }}
            whileHover={{ y: -8, rotate: 0 }} whileTap={{ scale: 0.96 }} onClick={() => go(g.id)}>
            <span className="cartridge-window">{g.art}</span>
            <span className="min-w-0 flex-1 text-left">
              <span className="block font-note text-[1.65rem] leading-7 text-plum">{g.title}</span>
              <span className="mt-1 block text-[0.95rem] font-semibold leading-snug text-plum/75">{g.text}</span>
              <span className="chip mt-3">{progress.games.includes(g.id) ? <><Check size={15} strokeWidth={4} /> Finished. Play again</> : "Play"}</span>
            </span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
