"""Generates an original, soft ambient piano loop -> public/music/our-song.mp3

Pure numpy synthesis: warm pad, plucked piano arpeggio, sub bass, glassy bells
and a synthetic reverb tail. No samples, no external URLs.
"""

import subprocess
import wave
from pathlib import Path

import numpy as np

SR = 44100
DUR = 132.0  # seconds
N = int(SR * DUR)
rng = np.random.default_rng(11)

NOTES = {
    "C3": 130.81, "D3": 146.83, "E3": 164.81, "F3": 174.61, "G3": 196.00, "A3": 220.00, "B3": 246.94,
    "C4": 261.63, "D4": 293.66, "E4": 329.63, "F4": 349.23, "G4": 392.00, "A4": 440.00, "B4": 493.88,
    "C5": 523.25, "D5": 587.33, "E5": 659.25, "F5": 698.46, "G5": 783.99, "A5": 880.00,
    "C6": 1046.50, "D6": 1174.66, "E6": 1318.51, "G6": 1567.98,
}

# 4 chords, 4 s each -> 16 s loop
CHORDS = [
    {"name": "Cmaj9", "bass": "C3", "notes": ["C4", "E4", "G4", "B4", "D5"], "arp": ["C4", "E4", "G4", "B4", "D5", "G5"]},
    {"name": "G/B", "bass": "B3", "notes": ["B3", "D4", "G4", "B4", "D5"], "arp": ["B3", "D4", "G4", "B4", "D5", "G5"]},
    {"name": "Am9", "bass": "A3", "notes": ["A3", "C4", "E4", "G4", "B4"], "arp": ["A3", "C4", "E4", "G4", "B4", "E5"]},
    {"name": "Fmaj9", "bass": "F3", "notes": ["F3", "A3", "C4", "E4", "G4"], "arp": ["F3", "A3", "C4", "E4", "G4", "C5"]},
]

BAR = 4.0
left = np.zeros(N, dtype=np.float64)
right = np.zeros(N, dtype=np.float64)


def add(sig, start, gain=1.0, pan=0.0):
    """Mix a mono signal into the stereo buffer with constant-power panning."""
    i0 = int(start * SR)
    if i0 >= N:
        return
    if i0 < 0:
        sig = sig[-i0:]
        i0 = 0
    seg = sig[: N - i0]
    l_gain = np.cos((pan + 1) * np.pi / 4) * gain
    r_gain = np.sin((pan + 1) * np.pi / 4) * gain
    left[i0 : i0 + len(seg)] += seg * l_gain
    right[i0 : i0 + len(seg)] += seg * r_gain


def env_adsr(n, attack, decay, sustain_level, release):
    a = max(1, int(attack * SR))
    d = max(1, int(decay * SR))
    r = max(1, int(release * SR))
    s = max(1, n - a - d - r)
    return np.concatenate(
        [
            np.linspace(0, 1, a) ** 1.5,
            np.linspace(1, sustain_level, d) ** 1.2,
            np.full(s, sustain_level),
            np.linspace(sustain_level, 0, r) ** 1.8,
        ]
    )[:n]


def pad_note(freq, dur, gain=0.1, pan=0.0, start=0.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    vib = 1 + 0.0018 * np.sin(2 * np.pi * 0.13 * t + rng.uniform(0, 6))
    tone = (
        np.sin(2 * np.pi * freq * vib * t)
        + 0.34 * np.sin(2 * np.pi * freq * 2.002 * t)
        + 0.14 * np.sin(2 * np.pi * freq * 3.004 * t)
        + 0.06 * np.sin(2 * np.pi * freq * 4.01 * t)
    )
    # gentle low-pass: smear with a short moving average
    k = 24
    tone = np.convolve(tone, np.ones(k) / k, mode="same")
    env = env_adsr(n, attack=2.6, decay=1.2, sustain_level=0.82, release=2.4)
    trem = 1 + 0.07 * np.sin(2 * np.pi * 0.17 * t + rng.uniform(0, 6))
    add(tone * env * trem, start, gain, pan)


def piano_note(freq, dur, gain=0.2, pan=0.0, start=0.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    body = (
        np.sin(2 * np.pi * freq * t) * np.exp(-t / 1.5)
        + 0.42 * np.sin(2 * np.pi * freq * 2 * t) * np.exp(-t / 0.75)
        + 0.18 * np.sin(2 * np.pi * freq * 3 * t) * np.exp(-t / 0.45)
        + 0.08 * np.sin(2 * np.pi * freq * 4.01 * t) * np.exp(-t / 0.3)
    )
    # soft attack
    att = np.minimum(1, t / 0.008)
    add(body * att, start, gain, pan)


def bell(freq, dur, gain=0.05, pan=0.0, start=0.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    tone = (
        np.sin(2 * np.pi * freq * t) * np.exp(-t / 2.2)
        + 0.5 * np.sin(2 * np.pi * freq * 2.76 * t) * np.exp(-t / 0.9)
        + 0.22 * np.sin(2 * np.pi * freq * 5.4 * t) * np.exp(-t / 0.5)
    )
    add(tone * np.minimum(1, t / 0.01), start, gain, pan)


def bass_note(freq, dur, gain=0.17, start=0.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    tone = np.sin(2 * np.pi * freq * t) + 0.28 * np.sin(2 * np.pi * freq * 2 * t) + 0.1 * np.sin(2 * np.pi * freq * 3 * t)
    env = env_adsr(n, attack=0.35, decay=2.4, sustain_level=0.55, release=1.6)
    add(tone * env, start, gain, 0.0)


# ── arrange ────────────────────────────────────────────────────────────────
bars = int(DUR // (BAR * 4)) + 1
for b in range(bars):
    t0 = b * BAR * 4
    if t0 >= DUR:
        break
    for ci, chord in enumerate(CHORDS):
        start = t0 + ci * BAR
        if start >= DUR:
            continue
        # pad (slightly overlapping release)
        for k, name in enumerate(chord["notes"]):
            pad_note(
                NOTES[name],
                BAR + 2.0,
                gain=0.052 if k > 0 else 0.058,
                pan=(-0.5 + k * 0.25),
                start=start,
            )
        bass_note(NOTES[chord["bass"]], BAR + 1.2, gain=0.15 if b % 2 == 0 else 0.12, start=start)

        # arpeggio: 8 notes per bar, gentle humanisation
        pattern = chord["arp"]
        step = BAR / 8
        for s in range(8):
            note = pattern[(s + ci) % len(pattern)]
            if rng.random() < 0.14:
                continue  # breathing space
            jitter = rng.normal(0, 0.008)
            velocity = 0.115 + rng.normal(0, 0.012) + (0.02 if s == 0 else 0)
            piano_note(
                NOTES[note],
                3.2,
                gain=max(0.05, velocity),
                pan=float(np.clip(rng.normal(0, 0.32), -0.7, 0.7)),
                start=start + s * step + jitter,
            )

        # sparse glassy bells in the upper register
        if b % 2 == 1 and ci in (0, 2):
            for _ in range(2):
                bell(
                    NOTES[rng.choice(["C6", "D6", "E6", "G6"])],
                    4.5,
                    gain=0.032,
                    pan=float(rng.uniform(-0.6, 0.6)),
                    start=start + rng.uniform(0.4, BAR - 0.6),
                )

# ── synthetic reverb ───────────────────────────────────────────────────────
def reverb(signal, seconds=2.4, mix=0.34):
    n_ir = int(seconds * SR)
    t = np.arange(n_ir) / SR
    ir = rng.normal(0, 1, n_ir) * np.exp(-t / 0.75)
    # soften the impulse (low-pass)
    ir = np.convolve(ir, np.ones(18) / 18, mode="same")
    ir /= np.sqrt(np.sum(ir**2))

    size = 1 << int(np.ceil(np.log2(len(signal) + n_ir)))
    wet = np.fft.irfft(np.fft.rfft(signal, size) * np.fft.rfft(ir, size))[: len(signal)]
    wet /= max(1e-9, np.max(np.abs(wet)))
    return signal * (1 - mix) + wet * mix * np.max(np.abs(signal))


left = reverb(left)
right = reverb(right)


def finalize(x):
    # gentle DC / sub rumble removal
    k = 4000
    kernel = np.ones(k) / k
    x = x - np.convolve(x, kernel, mode="same")
    x /= max(1e-9, np.max(np.abs(x)))
    x *= 0.89
    # fades
    fi, fo = int(4.5 * SR), int(7.0 * SR)
    x[:fi] *= np.linspace(0, 1, fi) ** 1.4
    x[-fo:] *= np.linspace(1, 0, fo) ** 1.4
    return x


left = finalize(left)
right = finalize(right)

stereo = np.stack([left, right], axis=1)
pcm = np.clip(stereo * 32767, -32768, 32767).astype(np.int16)

Path("public/music").mkdir(parents=True, exist_ok=True)
wav_path = Path("public/music/our-song.wav")
with wave.open(str(wav_path), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())

subprocess.run(
    [
        "ffmpeg", "-y", "-loglevel", "error",
        "-i", str(wav_path),
        "-codec:a", "libmp3lame", "-b:a", "160k",
        "-metadata", "title=Our Song", "-metadata", "artist=for you",
        "public/music/our-song.mp3",
    ],
    check=True,
)
wav_path.unlink()
print("peak", float(np.max(np.abs(stereo))), "rms", float(np.sqrt(np.mean(stereo**2))))
print("done", Path("public/music/our-song.mp3").stat().st_size // 1024, "KB")
