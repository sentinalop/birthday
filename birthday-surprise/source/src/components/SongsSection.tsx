import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useMusic } from "../context/MusicContext";
import { Controls, Cover, SeekBar } from "./MusicPlayer";
import { MusicNote } from "./art/Art";
import { SectionTitle } from "./ui/ui";
import { fx } from "../lib/fx";

export default function SongsSection() {
  const { songs, song, index, playing, toggle, error } = useMusic();
  return (
    <section className="mx-auto max-w-5xl">
      <SectionTitle title="Songs That Feel Like Us 🎵">Press play and stay a while. The music follows you around.</SectionTitle>
      {!song ? <p className="empty">Add songs in config.js and they will appear here.</p> : (
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
          <div className="turntable lg:sticky lg:top-24">
            <div className="relative mx-auto w-56">
              <span className="vinyl vinyl-spin block w-full" style={{ animationPlayState: playing ? "running" : "paused" }}>
                <Cover key={index} song={song} index={index} className="vinyl-label" />
              </span>
              <motion.span className="tonearm" animate={{ rotate: playing ? 24 : 0 }} transition={{ type: "spring" }} />
              {playing && [0, 1, 2, 3].map((i) => <MusicNote key={i} className="note-rise absolute w-6" style={{ left: `${[-8, 8, 82, 98][i]}%`, top: `${[40, 8, 74, 36][i]}%`, animationDelay: `${-i * 0.7}s` }} color={["#a98bf0", "#ff86ad", "#6fb7f5", "#ffab4d"][i]} />)}
            </div>
            <p className="mt-4 text-sm font-bold text-plum/60">{playing ? "Now playing" : "Ready when you are"}</p>
            <h2 className="font-note text-3xl leading-8 text-plum">{song.title}</h2>
            <p className="font-semibold text-plum/70">{song.artist}</p>
            <div className="my-3"><SeekBar active label="Current song progress" /></div>
            <Controls big />
            {error && <p className="mt-3 text-sm font-bold text-[#a8244f]" role="alert">{error}</p>}
          </div>
          <ol className="grid gap-4">
            {songs.map((s, i) => {
              const current = i === index, on = current && playing;
              return (
                <motion.li key={i} className={`song-card ${current ? "is-current" : ""}`} initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} whileHover={{ y: -4 }}>
                  <Cover song={s} index={i} className="h-20 w-20 sm:h-24 sm:w-24" />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-extrabold leading-6 text-plum">{s.title}</h3>
                    <p className="text-sm font-semibold text-plum/60">{s.artist}</p>
                    <p className="mt-1 font-note text-lg leading-6 text-berry">{s.caption}</p>
                  </div>
                  <button type="button" className="play-btn self-center" aria-label={`${on ? "Pause" : "Play"} ${s.title}`} onClick={(e) => { if (!on) fx.at(e.currentTarget, 10); toggle(i); }}>
                    {on ? <Pause className="fill-current" /> : <Play className="translate-x-0.5 fill-current" />}
                  </button>
                  <div className="basis-full"><SeekBar active={current} label={`Progress of ${s.title}`} /></div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      )}
    </section>
  );
}
