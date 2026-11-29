import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { config } from "../../config";
import { useApp } from "../../context/AppContext";
import { Bow, Cupcake, Flower, Heart, Sparkle, Teddy } from "../art/Art";
import GameShell, { Victory } from "./GameShell";
import { shuffle } from "../../lib/random";
import { clock } from "../../context/MusicContext";
import { fx } from "../../lib/fx";
import { sfx } from "../../lib/sound";

const FACES = {
  heart: <Heart className="w-3/4" />, flower: <Flower className="w-3/4" />, teddy: <Teddy className="w-3/4" />,
  star: <Sparkle className="w-3/4" color="#ffc933" />, cupcake: <Cupcake className="w-2/3" />, bow: <Bow className="w-4/5" color="#b79cff" />,
};
type Face = keyof typeof FACES;
const deal = () => shuffle((Object.keys(FACES) as Face[]).flatMap((f) => [f, f]));

export default function MemoryMatchGame() {
  const { add } = useApp();
  const [deck, setDeck] = useState(deal);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<Face[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const won = matched.length === 6;
  const timer = useRef<number>(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!started || won) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [started, won]);

  useEffect(() => {
    if (!won) return;
    add("games", "match"); sfx.win(); fx.confetti(140);
    const t = setTimeout(() => setShowResult(true), 1400);
    return () => clearTimeout(t);
  }, [won, add]);

  const flip = (i: number, el: Element) => {
    if (flipped.length === 2 || flipped.includes(i) || matched.includes(deck[i])) return;
    setStarted(true); sfx.flip();
    const next = [...flipped, i];
    setFlipped(next);
    if (next.length < 2) return;
    setMoves((m) => m + 1);
    const [a, b] = next;
    if (deck[a] === deck[b]) {
      timer.current = window.setTimeout(() => { setMatched((m) => [...m, deck[a]]); setFlipped([]); sfx.correct(); fx.at(el, 12); }, 420);
    } else timer.current = window.setTimeout(() => { setFlipped([]); sfx.flip(); }, 950);
  };

  const again = () => { clearTimeout(timer.current); setDeck(deal()); setFlipped([]); setMatched([]); setMoves(0); setSeconds(0); setStarted(false); setShowResult(false); };

  return (
    <GameShell title="Memory Match" intro="Flip two cards at a time and find all six pairs.">
      {showResult ? (
        <Victory title="All matched!" score={`${moves} moves in ${clock(seconds)}`} text={config.games.memory.victory} onAgain={again} />
      ) : (
        <>
          <div className="mb-4 flex flex-wrap justify-center gap-3">
            <span className="stat">Moves <b data-testid="moves">{moves}</b></span>
            <span className="stat">Time <b>{clock(seconds)}</b></span>
            <span className="stat">Pairs <b>{matched.length}/6</b></span>
          </div>
          <div className="memory-grid">
            {deck.map((face, i) => {
              const isMatched = matched.includes(face);
              const up = isMatched || flipped.includes(i);
              return (
                <motion.button key={i} type="button" className="mcard no-tap-fx" data-face={face}
                  aria-label={up ? `Card ${i + 1}: ${face}${isMatched ? ", matched" : ""}` : `Card ${i + 1}, face down`}
                  initial={{ opacity: 0, y: -60, rotate: -20 }}
                  animate={isMatched ? { opacity: 1, y: [0, -14, 0], rotate: [0, -6, 6, 0] } : { opacity: 1, y: 0, rotate: 0 }}
                  transition={{ delay: isMatched ? 0 : i * 0.04 }} whileTap={{ scale: 0.92 }}
                  onClick={(e) => flip(i, e.currentTarget)}>
                  <span className={`flip ${up ? "is-flipped" : ""}`}>
                    <span className="flip-face mcard-back"><Heart className="w-2/5" color="#fff" /></span>
                    <span className={`flip-face flip-back mcard-front ${isMatched ? "is-matched" : ""}`}>{FACES[face]}</span>
                  </span>
                </motion.button>
              );
            })}
          </div>
          <button type="button" className="chip mt-4" onClick={() => { sfx.click(); again(); }}>Shuffle and restart</button>
        </>
      )}
    </GameShell>
  );
}
