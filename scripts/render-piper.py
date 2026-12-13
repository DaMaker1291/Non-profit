#!/usr/bin/env python3
"""Render many texts with one piper model load, one sentence at a time.

`piper` the CLI loads its 109 MB model for every call: measured here at ~6 s of
startup for ~0.4 s of speech, which is 2.6 hours for the 2,972 frames in this
repo. This driver loads the model once and loops, so the same render takes
minutes, and it inserts the configured silence between sentences instead of
leaving the gap to whichever default the CLI happens to use.

Input is a JSON list of {"id": str, "text": str, "out": path}. Output is one
WAV per job at 22.05 kHz mono; the caller converts and normalises with ffmpeg.

Usage:
  python3 render-piper.py --model M.onnx --jobs jobs.json [--length-scale 1.12]
                          [--silence 0.35]
"""
import argparse
import json
import re
import sys
import wave

from piper import PiperVoice
from piper.config import SynthesisConfig

# A sentence ends at . ! or ? followed by a space and a capital, or at the end
# of the frame. Frames are one or two sentences by the audio config's limit.
SENTENCE = re.compile(r"(?<=[.!?])\s+")


def render(voice, text, syn, silence_frames):
    chunks = []
    for sentence in [s for s in SENTENCE.split(text.strip()) if s.strip()]:
        for chunk in voice.synthesize(sentence, syn):
            chunks.append(chunk.audio_int16_bytes)
        if silence_frames:
            chunks.append(b"\x00\x00" * silence_frames)
    return b"".join(chunks)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--model", required=True)
    ap.add_argument("--jobs", required=True)
    ap.add_argument("--length-scale", type=float, default=1.0)
    ap.add_argument("--silence", type=float, default=0.0)
    args = ap.parse_args()

    voice = PiperVoice.load(args.model)
    syn = SynthesisConfig(length_scale=args.length_scale)
    rate = voice.config.sample_rate
    silence_frames = int(round(args.silence * rate))

    with open(args.jobs, encoding="utf-8") as f:
        jobs = json.load(f)

    for index, job in enumerate(jobs, 1):
        audio = render(voice, job["text"], syn, silence_frames)
        with wave.open(job["out"], "wb") as wav:
            wav.setnchannels(1)
            wav.setsampwidth(2)
            wav.setframerate(rate)
            wav.writeframes(audio)
        if index % 50 == 0:
            print(f"  piper {index}/{len(jobs)} …", flush=True)
    print(f"piper rendered {len(jobs)} frames at {rate} Hz", flush=True)


if __name__ == "__main__":
    sys.exit(main())
