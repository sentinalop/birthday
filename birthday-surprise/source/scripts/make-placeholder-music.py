"""Creates four original music-box placeholder tunes in public/music."""
import numpy as np, subprocess, wave, os, tempfile

SR = 32000
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "music")

def freq(m): return 440 * 2 ** ((m - 69) / 12)

def note(m, dur, vol, kind="box"):
    t = np.arange(int(SR * dur)) / SR
    f = freq(m)
    if kind == "box":
        w = np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*2*f*t)*np.exp(-3*t) + .12*np.sin(2*np.pi*4.02*f*t)*np.exp(-8*t)
        env = np.exp(-3.2*t/max(dur,.4))
    else:
        w = np.sin(2*np.pi*f*t) + .2*np.sin(2*np.pi*2*f*t)
        env = np.minimum(1, t/.25) * np.minimum(1, (dur-t)/.4)
    env *= np.minimum(1, t/.008) * np.clip((dur - t)/.03, 0, 1)
    return w * env * vol

def song(idx, root, prog, bpm, beats, seed):
    rng = np.random.default_rng(seed)
    beat = 60 / bpm
    bar = beat * beats
    bars = prog * 3
    buf = np.zeros(int(SR * (bar * len(bars) + 3)))
    def add(at, sig):
        i = int(at*SR); n = min(len(sig), len(buf)-i); buf[i:i+n] += sig[:n]
    motif = [rng.integers(0, 4) for _ in range(beats)]
    for b, (off, quality) in enumerate(bars):
        base = root + off
        third = 4 if quality == "M" else 3
        chord = [0, third, 7, 12]
        t0 = b * bar
        add(t0, note(base-12, bar, .20, "pad"))
        for c in chord[:3]:
            add(t0, note(base+c, bar, .045, "pad"))
        for k in range(beats*2):
            add(t0 + k*beat/2, note(base + chord[[0,2,1,2,3,2,1,2][k % 8]], 1.0, .11))
        for k in range(beats):
            if k and rng.random() < .22: continue
            tone = chord[(motif[k] + (b // len(prog))) % 4]
            add(t0 + k*beat, note(base + 12 + tone, beat*2.2, .24))
    add(len(bars)*bar, note(root+12, 2.8, .3)); add(len(bars)*bar+.12, note(root+19, 2.6, .2))
    # soft echo
    d = int(SR*.23); echo = np.copy(buf); echo[d:] += buf[:-d]*.22
    echo = echo / np.max(np.abs(echo)) * .82
    path = os.path.join(tempfile.gettempdir(), f"bday-song-{idx}.wav")
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((echo*32767).astype(np.int16).tobytes())
    subprocess.run(["ffmpeg","-y","-loglevel","error","-i",path,"-b:a","80k",os.path.join(OUT,f"song-{idx}.mp3")], check=True)
    os.remove(path)

M, m = "M", "m"
os.makedirs(OUT, exist_ok=True)
song(1, 60, [(0,M),(7,M),(9,m),(5,M)], 92, 4, 3)
song(2, 65, [(0,M),(9,m),(5,M),(7,M)], 112, 4, 8)
song(3, 57, [(0,m),(8,M),(3,M),(10,M)], 76, 4, 11)
song(4, 62, [(0,M),(5,M),(2,m),(7,M)], 96, 3, 21)
print("done")
