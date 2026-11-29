import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useApp } from "../../context/AppContext";
import { SectionTitle, LoveButton } from "../ui/ui";

export default function GameShell({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  const { go } = useApp();
  return (
    <section className="game mx-auto max-w-2xl text-center">
      <SectionTitle title={title}>{intro}</SectionTitle>
      {children}
      <button type="button" className="chip mt-6" onClick={() => go("games")}>Choose another game</button>
    </section>
  );
}

export function Victory({ title, text, score, onAgain }: { title: string; text: string; score?: string; onAgain: () => void }) {
  const { go } = useApp();
  return (
    <motion.div className="panel mx-auto max-w-md" role="status" initial={{ scale: 0.5, opacity: 0, rotate: -6 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ type: "spring", bounce: 0.5 }}>
      <motion.div className="mx-auto -mt-2 w-fit text-6xl" animate={{ rotate: [-12, 12, -12], y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} aria-hidden>🏆</motion.div>
      <h2 className="font-script text-5xl text-berry">{title}</h2>
      {score && <p className="mt-2 text-2xl font-extrabold text-plum">{score}</p>}
      <p className="mt-3 font-note text-2xl leading-8 text-plum">{text}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <LoveButton soft onClick={onAgain}>Play again</LoveButton>
        <LoveButton onClick={() => go("map")}>Back to the map</LoveButton>
      </div>
    </motion.div>
  );
}
