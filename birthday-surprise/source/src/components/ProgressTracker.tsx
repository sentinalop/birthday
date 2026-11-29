import { motion } from "framer-motion";
import { STOPS, useApp } from "../context/AppContext";
import { HEART_D } from "./art/Art";

export default function ProgressTracker() {
  const { goals, doneCount, go } = useApp();
  const percent = Math.round((doneCount / STOPS.length) * 100);
  return (
    <button type="button" className="progress" onClick={() => go("map")}
      aria-label={`Journey progress ${percent} percent. ${doneCount} of ${STOPS.length} stops complete. Open the map.`}>
      <span className="flex items-center gap-1">
        {STOPS.map((s) => (
          <motion.svg key={s.id} viewBox="0 0 100 96" className="w-4 sm:w-5" animate={goals[s.id].done ? { scale: [1, 1.6, 1] } : { scale: 1 }} transition={{ duration: 0.6 }}>
            <path d={HEART_D} fill={goals[s.id].done ? "#f0558a" : "#fff"} stroke="#f58fb2" strokeWidth="9" />
          </motion.svg>
        ))}
      </span>
      <span className="tabular-nums">{percent}%</span>
    </button>
  );
}
