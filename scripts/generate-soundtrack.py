from pathlib import Path
import wave

import numpy as np


SAMPLE_RATE = 44_100
DURATION = 35.136
FRAMES = int(SAMPLE_RATE * DURATION)
TIME = np.arange(FRAMES, dtype=np.float64) / SAMPLE_RATE
RNG = np.random.default_rng(1907)
LEFT = np.zeros(FRAMES, dtype=np.float64)
RIGHT = np.zeros(FRAMES, dtype=np.float64)


def add(start: float, left: np.ndarray, right: np.ndarray | None = None) -> None:
    begin = int(start * SAMPLE_RATE)
    if begin >= FRAMES:
        return
    end = min(FRAMES, begin + len(left))
    LEFT[begin:end] += left[: end - begin]
    RIGHT[begin:end] += (right if right is not None else left)[: end - begin]


def envelope(length: int, attack: float, release: float) -> np.ndarray:
    env = np.ones(length, dtype=np.float64)
    a = min(length, max(1, int(attack * SAMPLE_RATE)))
    r = min(length, max(1, int(release * SAMPLE_RATE)))
    env[:a] = np.linspace(0.0, 1.0, a, endpoint=False) ** 1.6
    env[-r:] *= np.linspace(1.0, 0.0, r, endpoint=True) ** 1.2
    return env


def smooth_noise(length: int, cutoff: float) -> np.ndarray:
    noise = RNG.normal(0.0, 1.0, length)
    alpha = cutoff / SAMPLE_RATE
    result = np.empty_like(noise)
    value = 0.0
    for index, sample in enumerate(noise):
        value += alpha * (sample - value)
        result[index] = value
    return result


CHORDS = [
    ([110.00, 130.81, 164.81, 196.00, 246.94], 55.00),
    ([87.31, 110.00, 130.81, 164.81, 196.00], 43.65),
    ([130.81, 164.81, 196.00, 246.94, 293.66], 65.41),
    ([98.00, 123.47, 146.83, 164.81, 220.00], 49.00),
]


for bar in range(18):
    start = bar * 2.0
    notes, root = CHORDS[bar % 4]
    length = int(2.65 * SAMPLE_RATE)
    local_time = np.arange(length) / SAMPLE_RATE
    env = envelope(length, 0.26, 0.82)
    for index, freq in enumerate(notes):
        detune = 0.17 + index * 0.021
        phase = RNG.uniform(0.0, np.pi * 2.0)
        tone = (
            np.sin(2.0 * np.pi * (freq + detune) * local_time + phase)
            + 0.24 * np.sin(2.0 * np.pi * (freq * 2.0 - detune) * local_time + phase * 0.7)
            + 0.07 * np.sin(2.0 * np.pi * (freq * 3.0) * local_time + phase * 1.3)
        )
        shimmer = 1.0 + 0.045 * np.sin(2.0 * np.pi * 0.23 * local_time + index)
        gain = (0.017 if index < 2 else 0.012) * shimmer * env
        pan = 0.28 * np.sin(index * 1.7 + 0.6)
        add(start, tone * gain * (1.0 - pan), tone * gain * (1.0 + pan))

    bass_time = np.arange(int(2.05 * SAMPLE_RATE)) / SAMPLE_RATE
    bass_env = envelope(len(bass_time), 0.015, 0.55)
    bass = np.sin(2.0 * np.pi * root * bass_time) + 0.18 * np.sin(2.0 * np.pi * root * 2.0 * bass_time)
    add(start, bass * bass_env * 0.035)


texture = smooth_noise(FRAMES, 230.0)
texture = np.tanh(texture * 0.33)
texture_env = np.sin(np.pi * np.clip(TIME / DURATION, 0.0, 1.0)) ** 0.45
texture *= texture_env * 0.028
LEFT += texture
RIGHT += np.roll(texture, 911)


BEAT = 0.5
for beat_index in range(int(DURATION / BEAT)):
    beat_time = beat_index * BEAT
    length = int(0.34 * SAMPLE_RATE)
    local_time = np.arange(length) / SAMPLE_RATE
    kick_env = np.exp(-local_time * 19.0)
    sweep = 42.0 + 92.0 * np.exp(-local_time * 31.0)
    kick = np.sin(2.0 * np.pi * np.cumsum(sweep) / SAMPLE_RATE) * kick_env
    level = 0.055 if 9.0 <= beat_time < 31.0 else 0.027
    add(beat_time, kick * level)

for beat_index in range(int(DURATION / (BEAT * 0.5))):
    hit_time = beat_index * BEAT * 0.5
    if not 8.7 <= hit_time < 31.0:
        continue
    length = int(0.075 * SAMPLE_RATE)
    noise = RNG.normal(0.0, 1.0, length)
    noise -= smooth_noise(length, 5200.0)
    env = np.exp(-np.arange(length) / SAMPLE_RATE * 58.0)
    pan = 0.22 if beat_index % 2 else -0.22
    add(hit_time, noise * env * 0.018 * (1.0 - pan), noise * env * 0.018 * (1.0 + pan))


arp_notes = [440.0, 523.25, 659.25, 783.99, 523.25, 659.25, 880.0, 659.25]
for index in range(int(DURATION / 0.25)):
    start = index * 0.25
    if not 9.7 <= start < 24.4:
        continue
    length = int(0.28 * SAMPLE_RATE)
    local_time = np.arange(length) / SAMPLE_RATE
    env = np.exp(-local_time * 10.0) * envelope(length, 0.006, 0.12)
    freq = arp_notes[index % len(arp_notes)] * (0.5 if index % 8 in (0, 3) else 1.0)
    tone = np.sin(2.0 * np.pi * freq * local_time) + 0.22 * np.sin(2.0 * np.pi * freq * 2.0 * local_time)
    pan = 0.42 * np.sin(index * 0.67)
    add(start, tone * env * 0.009 * (1.0 - pan), tone * env * 0.009 * (1.0 + pan))


for cut in [3.5, 5.75, 9.8, 13.0, 17.5, 20.5, 24.5, 26.7, 31.0]:
    whoosh_length = int(0.62 * SAMPLE_RATE)
    local_time = np.arange(whoosh_length) / SAMPLE_RATE
    env = (local_time / 0.62) ** 2.1
    noise = RNG.normal(0.0, 1.0, whoosh_length)
    noise_l = smooth_noise(whoosh_length, 900.0)
    noise_h = noise - smooth_noise(whoosh_length, 4100.0)
    sweep = 0.35 + 0.65 * np.sin(np.pi * np.clip(local_time / 0.62, 0.0, 1.0))
    signal = (noise_l * 0.7 + noise_h * 0.45) * env * sweep
    add(cut - 0.52, signal * 0.055 * 1.35, signal * 0.055 * 0.7)

    impact_length = int(0.72 * SAMPLE_RATE)
    local_time = np.arange(impact_length) / SAMPLE_RATE
    impact_env = np.exp(-local_time * 10.5)
    impact = np.sin(2.0 * np.pi * 47.0 * local_time) * impact_env
    impact += RNG.normal(0.0, 1.0, impact_length) * np.exp(-local_time * 22.0) * 0.26
    add(cut, impact * 0.058)


shimmer_time = np.arange(int(4.2 * SAMPLE_RATE)) / SAMPLE_RATE
shimmer_env = envelope(len(shimmer_time), 0.18, 3.4)
for freq, pan in [(523.25, -0.5), (659.25, 0.0), (783.99, 0.5), (1046.5, 0.16)]:
    tone = np.sin(2.0 * np.pi * freq * shimmer_time) + 0.16 * np.sin(2.0 * np.pi * freq * 2.0 * shimmer_time)
    add(31.0, tone * shimmer_env * 0.011 * (1.0 - pan), tone * shimmer_env * 0.011 * (1.0 + pan))


fade_in = np.clip(TIME / 0.22, 0.0, 1.0) ** 1.7
fade_out = np.clip((DURATION - TIME) / 0.9, 0.0, 1.0) ** 1.5
LEFT *= fade_in * fade_out
RIGHT *= fade_in * fade_out

stereo = np.stack([LEFT, RIGHT], axis=1)
stereo = np.tanh(stereo * 1.55)
stereo *= 0.88 / max(0.0001, np.max(np.abs(stereo)))

output_dir = Path(__file__).resolve().parent.parent / "public" / "audio"
output_dir.mkdir(parents=True, exist_ok=True)
output = output_dir / "soundtrack.wav"
with wave.open(str(output), "wb") as wav_file:
    wav_file.setnchannels(2)
    wav_file.setsampwidth(2)
    wav_file.setframerate(SAMPLE_RATE)
    wav_file.writeframes((stereo * 32767.0).astype(np.int16).tobytes())

print(output)
