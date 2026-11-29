import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { config } from "../config";
import { useApp } from "./AppContext";

function useMusicState() {
  const { soundOn, setSoundOn, flag } = useApp();
  const songs = config.songs;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  if (!audioRef.current) { audioRef.current = new Audio(); audioRef.current.preload = "none"; }
  const audio = audioRef.current;

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [error, setError] = useState("");
  const indexRef = useRef(0);

  /** Only ever called from a click, so nothing autoplays. */
  const play = useCallback((i: number = indexRef.current) => {
    const song = songs[i]; if (!song) return;
    if (audio.dataset.track !== String(i)) {
      audio.dataset.track = String(i);
      audio.src = song.file;
      setTime(0); setDuration(0);
      indexRef.current = i; setIndex(i);
    } else if (audio.error) audio.load();
    setError("");
    setSoundOn(true); audio.muted = false;
    audio.play().catch((e: Error) => {
      if (e.name !== "AbortError") setError(`Couldn't play "${song.file}". Check that the file is in the music folder.`);
    });
  }, [audio, songs, setSoundOn]);

  const toggle = useCallback((i: number = indexRef.current) => {
    if (i === indexRef.current && !audio.paused) audio.pause();
    else play(i);
  }, [audio, play]);

  const step = useCallback((d: number) => {
    if (songs.length) play((indexRef.current + d + songs.length) % songs.length);
  }, [play, songs.length]);

  const seek = useCallback((t: number) => {
    if (Number.isFinite(audio.duration)) { audio.currentTime = t; setTime(t); }
  }, [audio]);

  useEffect(() => {
    const events: [string, () => void][] = [
      ["play", () => setPlaying(true)],
      ["playing", () => flag("song")],
      ["pause", () => setPlaying(false)],
      ["timeupdate", () => setTime(audio.currentTime)],
      ["durationchange", () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0)],
      ["ended", () => step(1)],
      ["error", () => { setPlaying(false); setError(`Couldn't load "${songs[indexRef.current]?.file}". Check that the file is in the music folder.`); }],
    ];
    events.forEach(([n, f]) => audio.addEventListener(n, f));
    return () => events.forEach(([n, f]) => audio.removeEventListener(n, f));
  }, [audio, flag, step, songs]);

  useEffect(() => { audio.volume = volume; }, [audio, volume]);
  useEffect(() => { audio.muted = !soundOn; }, [audio, soundOn]);

  return { songs, index, song: songs[index], playing, time, duration, volume, error, play, toggle, next: () => step(1), prev: () => step(-1), seek, setVolume };
}

const Ctx = createContext<ReturnType<typeof useMusicState> | null>(null);
export function MusicProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={useMusicState()}>{children}</Ctx.Provider>;
}
export function useMusic() {
  const value = useContext(Ctx);
  if (!value) throw new Error("useMusic must be used inside MusicProvider");
  return value;
}
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
