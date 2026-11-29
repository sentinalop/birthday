import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ListMusic, Music, Pause, Play, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { useState } from "react";
import { clock, useMusic } from "../context/MusicContext";
import type { Song } from "../types";
import { Flower, Heart, MusicNote, Sparkle } from "./art/Art";
import { sfx } from "../lib/sound";

const COVERS = [["#ffb7d0", "#cbb5ff"], ["#b5dcff", "#ffe79a"], ["#d4c2ff", "#ffd0b8"], ["#ffd0b8", "#ff9fc0"]];

export function Cover({ song, index, className = "" }: { song: Song; index: number; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (song.cover && !failed) return <img src={song.cover} alt="" className={`cover ${className}`} onError={() => setFailed(true)} />;
  const [a, b] = COVERS[index % COVERS.length];
  const Art = [Heart, Flower, MusicNote, Sparkle][index % 4];
  return <span className={`cover grid place-items-center ${className}`} style={{ background: `linear-gradient(140deg, ${a}, ${b})` }} aria-hidden><Art className="w-1/2" color="#fff" /></span>;
}

export function SeekBar({ active, label }: { active: boolean; label: string }) {
  const { time, duration, seek } = useMusic();
  const t = active ? time : 0, d = active ? duration : 0;
  return (
    <span className="flex items-center gap-2 text-xs font-bold tabular-nums text-plum/70">
      <span className="w-8 text-right">{clock(t)}</span>
      <input type="range" className="slider flex-1" min={0} max={d || 1} step={0.1} value={Math.min(t, d || 1)} disabled={!d}
        style={{ "--fill": `${d ? (t / d) * 100 : 0}%` }} aria-label={label} aria-valuetext={`${clock(t)} of ${clock(d)}`} onChange={(e) => seek(Number(e.target.value))} />
      <span className="w-8">{d ? clock(d) : "–:––"}</span>
    </span>
  );
}

export function Controls({ big = false }: { big?: boolean }) {
  const { playing, toggle, next, prev, volume, setVolume, song } = useMusic();
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-4">
        <button type="button" className="round-btn" aria-label="Previous track" onClick={() => { sfx.click(); prev(); }}><SkipBack size={20} className="fill-current" /></button>
        <button type="button" className={`play-btn ${big ? "play-btn-big" : ""}`} aria-label={playing ? "Pause" : `Play ${song?.title ?? ""}`} onClick={() => toggle()}>
          {playing ? <Pause className="fill-current" /> : <Play className="translate-x-0.5 fill-current" />}
        </button>
        <button type="button" className="round-btn" aria-label="Next track" onClick={() => { sfx.click(); next(); }}><SkipForward size={20} className="fill-current" /></button>
      </div>
      <label className="flex w-full max-w-56 items-center gap-2 text-plum/70">
        <Volume2 size={18} aria-hidden />
        <input type="range" className="slider flex-1" min={0} max={1} step={0.05} value={volume} style={{ "--fill": `${volume * 100}%` }} aria-label="Volume" onChange={(e) => setVolume(Number(e.target.value))} />
      </label>
    </div>
  );
}

/** The floating player that stays with her on every screen. */
export default function MusicPlayer() {
  const { songs, song, index, playing, play, error } = useMusic();
  const [open, setOpen] = useState(false);
  const [list, setList] = useState(false);
  if (!song) return null;
  return (
    <div className="mini-player">
      <AnimatePresence>
        {open && (
          <motion.div className="player-panel" role="region" aria-label="Music player"
            initial={{ opacity: 0, scale: 0.5, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.5, y: 30 }} transition={{ type: "spring", bounce: 0.3, duration: 0.45 }}>
            <div className="flex items-center gap-3">
              <Cover key={index} song={song} index={index} className="h-14 w-14" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-extrabold text-plum" data-testid="mini-title">{song.title}</p>
                <p className="truncate text-sm font-semibold text-plum/60">{song.artist}</p>
              </div>
              <button type="button" className="icon-btn" aria-label={list ? "Hide playlist" : "Show playlist"} aria-expanded={list} onClick={() => { sfx.click(); setList(!list); }}><ListMusic size={20} /></button>
              <button type="button" className="icon-btn" aria-label="Minimise player" onClick={() => { sfx.click(); setOpen(false); }}><ChevronDown size={22} /></button>
            </div>
            {list && (
              <ol className="playlist">
                {songs.map((s, i) => (
                  <li key={i}><button type="button" className={i === index ? "is-current" : ""} onClick={() => play(i)}>
                    <span className="truncate">{s.title}</span>{i === index && playing && <span className="eq" aria-label="Now playing"><i /><i /><i /></span>}
                  </button></li>
                ))}
              </ol>
            )}
            {error && <p className="mt-2 text-sm font-bold text-[#a8244f]" role="alert">{error}</p>}
            <div className="my-2"><SeekBar active label="Song progress" /></div>
            <Controls />
          </motion.div>
        )}
      </AnimatePresence>
      {!open && (
        <motion.button type="button" className={`disc-btn ${playing ? "is-playing" : ""}`} aria-label={`Open music player. ${playing ? "Playing" : "Paused"}: ${song.title}`}
          initial={{ scale: 0 }} animate={{ scale: 1 }} whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.9 }} onClick={() => { sfx.click(); setOpen(true); }}>
          <span className="vinyl vinyl-spin" style={{ animationPlayState: playing ? "running" : "paused" }} />
          <span className="disc-note"><Music size={15} strokeWidth={3} /></span>
        </motion.button>
      )}
    </div>
  );
}
