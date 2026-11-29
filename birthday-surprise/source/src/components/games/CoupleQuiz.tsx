import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { config } from "../../config";
import { useApp } from "../../context/AppContext";
import { Heart, Teddy } from "../art/Art";
import { LoveButton } from "../ui/ui";
import GameShell, { Victory } from "./GameShell";
import { shuffle } from "../../lib/random";
import { fx } from "../../lib/fx";
import { sfx } from "../../lib/sound";

export default function CoupleQuiz() {
  const { add } = useApp();
  const quiz = config.games.quiz;
  const [round, setRound] = useState(0);
  const questions = useMemo(() => quiz.questions.map((q) => ({ ...q, order: shuffle(q.options.map((_, i) => i)) })), [quiz, round]);
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [reaction, setReaction] = useState("");
  const q = questions[n];
  const finished = n >= questions.length;
  const isRight = (i: number) => q.answer === "any" || i === q.answer;

  const choose = (i: number, el: Element) => {
    if (picked !== null) return;
    setPicked(i);
    const list = isRight(i) ? quiz.rightReactions : quiz.wrongReactions;
    setReaction(list[(n + i + round) % list.length] ?? "");
    if (isRight(i)) { setScore((s) => s + 1); sfx.correct(); fx.at(el, 18); } else sfx.wrong();
  };
  const next = () => {
    setPicked(null); setN(n + 1);
    if (n + 1 >= questions.length) { add("games", "quiz"); sfx.win(); fx.confetti(130); }
  };
  const again = () => { setN(0); setPicked(null); setScore(0); setRound((r) => r + 1); };
  const result = score === questions.length ? quiz.perfectResult : score >= questions.length / 2 ? quiz.goodResult : quiz.lowResult;

  return (
    <GameShell title="How Well Do You Know Us?" intro="No pressure. The bear is only judging a little.">
      {!questions.length ? <p className="empty">Add quiz questions in config.js.</p> : finished ? (
        <Victory title="Quiz complete!" score={`${score} out of ${questions.length}`} text={result} onAgain={again} />
      ) : (
        <>
          <div className="quiz-track" role="progressbar" aria-valuemin={1} aria-valuemax={questions.length} aria-valuenow={n + 1} aria-label="Question">
            <motion.div className="quiz-fill" animate={{ width: `${((n + (picked !== null ? 1 : 0)) / questions.length) * 100}%` }} />
          </div>
          <div className="mb-4 flex justify-center gap-3"><span className="stat">Question <b>{n + 1}/{questions.length}</b></span><span className="stat">Score <b>{score}</b></span></div>
          <AnimatePresence mode="wait">
            <motion.div key={`${round}-${n}`} className="panel text-center" initial={{ x: 120, opacity: 0, rotate: 5 }} animate={{ x: 0, opacity: 1, rotate: 0 }} exit={{ x: -120, opacity: 0, rotate: -5 }} transition={{ duration: 0.35 }}>
              <h2 className="font-note text-3xl leading-9 text-plum">{q.question}</h2>
              <div className="mt-5 grid gap-3">
                {q.order.map((i) => {
                  const state = picked === null ? "" : isRight(i) && (q.answer !== "any" || i === picked) ? "is-right" : i === picked ? "is-wrong" : "is-dim";
                  return (
                    <motion.button key={i} type="button" className={`option ${state}`} data-right={isRight(i)} disabled={picked !== null}
                      whileHover={picked === null ? { scale: 1.025, x: 4 } : undefined} whileTap={{ scale: 0.97 }}
                      animate={state === "is-wrong" ? { x: [0, -10, 10, -7, 7, 0] } : state === "is-right" ? { scale: [1, 1.07, 1] } : {}}
                      onClick={(e) => choose(i, e.currentTarget)}>
                      <span className="min-w-0 flex-1">{q.options[i]}</span>
                      {state === "is-right" && <Heart className="w-6 shrink-0" />}
                      {state === "is-wrong" && <span className="shrink-0 text-xl" aria-label="Not this one">🙈</span>}
                    </motion.button>
                  );
                })}
              </div>
              <div aria-live="polite">
                {picked !== null && (
                  <motion.div className="quiz-after mt-5 flex flex-col items-center gap-3" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
                    onAnimationComplete={() => document.querySelector(".quiz-after")?.scrollIntoView({ block: "nearest", behavior: "smooth" })}>
                    <div className="flex items-center gap-3">
                      <motion.div className="w-14 shrink-0" animate={isRight(picked) ? { y: [0, -12, 0, -8, 0] } : { rotate: [0, -14, 14, -10, 0] }} transition={{ duration: 0.9 }}><Teddy wave={isRight(picked)} className="w-full" /></motion.div>
                      <p className="font-note text-2xl leading-7 text-plum">{reaction}</p>
                    </div>
                    <LoveButton onClick={next}>{n + 1 === questions.length ? "See my score" : "Next question"}</LoveButton>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </>
      )}
    </GameShell>
  );
}
