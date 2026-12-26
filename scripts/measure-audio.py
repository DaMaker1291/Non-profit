#!/usr/bin/env python3
"""Measure lesson audio with ffmpeg and report only objective numbers.

Reads one JSON object on stdin:

  {"files": [{"key": str, "path": str, "words": int}],
   "lessons": [{"key": str, "files": [path, ...], "words": int}]}

Returns {"files": {key: metrics}, "lessons": {key: metrics}}.  Nothing here
plays audio out loud: ffmpeg writes to a pipe or `-f null -`.

Rules measured (Batch 41):
  words per minute 120..145, integrated loudness -16 LUFS +/- 1 LU,
  true peak < -1.5 dBFS, no internal silent gap > 0.5 s, start/end silent
  padding <= 0.2 s, no clipped samples.

Audio is decoded to mono 22.05 kHz f32 (the AAC frames are joined in lesson
order for a lesson unit).  A silent sample is below -50 dBFS (0.003162); a
silent gap is a run of at least 0.05 s below that threshold.  A clipped sample
is |x| >= 0.99999 in the decoded float signal.
"""
import concurrent.futures
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import numpy as np

SR = 22050
THRESHOLD = 10 ** (-50 / 20)
MIN_SILENCE = 0.05
CLIP_LEVEL = 0.99999
# CHROME-independent, machine-independent: the ffmpeg on PATH, else Homebrew's.
FFMPEG = os.environ.get("FFMPEG") or shutil.which("ffmpeg") or "/opt/homebrew/bin/ffmpeg"


def decode(path):
    p = subprocess.run(
        [FFMPEG, "-hide_banner", "-loglevel", "error", "-i", path,
         "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
        capture_output=True,
    )
    if p.returncode != 0:
        raise RuntimeError(f"decode {path}: {p.stderr.decode()[:300]}")
    return np.frombuffer(p.stdout, dtype="<f4").copy()


def decode_concat(paths):
    # Decode each clip on its own and join the PCM. Using ffmpeg's concat
    # demuxer on compressed .m4a clips carries AAC decoder state across file
    # boundaries and invents peaks that are not in any clip; a learner plays
    # the clips one at a time, so the lesson unit is the clean PCM join.
    arrays = [decode(path) for path in paths]
    if not arrays:
        return np.zeros(0, dtype=np.float32)
    return np.concatenate(arrays)


def runs(mask):
    d = np.diff(np.r_[np.int8(0), mask.astype(np.int8), np.int8(0)])
    return list(zip(np.where(d == 1)[0], np.where(d == -1)[0]))


def silence_metrics(x, duration):
    pairs = [(s / SR, e / SR) for s, e in runs(np.abs(x) < THRESHOLD)
             if (e - s) / SR >= MIN_SILENCE - 1e-9]
    start_pad = pairs[0][1] if pairs and pairs[0][0] <= 0.051 else 0.0
    end_pad = duration - pairs[-1][0] if pairs and pairs[-1][1] >= duration - 0.051 else 0.0
    internal = [e - s for s, e in pairs if s > start_pad + 0.001 and e < duration - end_pad - 0.001]
    longest_gap = max(internal) if internal else 0.0
    return start_pad, end_pad, longest_gap


def loudness_from_pcm(x):
    raw = np.ascontiguousarray(x, dtype="<f4").tobytes()
    p = subprocess.run(
        [FFMPEG, "-hide_banner", "-nostats", "-f", "f32le", "-ar", str(SR),
         "-ac", "1", "-i", "-", "-af", "ebur128=peak=true", "-f", "null", "-"],
        input=raw, capture_output=True,
    )
    if p.returncode != 0:
        raise RuntimeError(p.stderr.decode()[-400:])
    e = p.stderr.decode(errors="replace")
    m = re.findall(r"Integrated loudness:\s*\n\s*I:\s*(-?[\d.]+) LUFS", e)
    lufs = float(m[-1]) if m else None
    m = re.findall(r"True peak:\s*\n\s*Peak:\s*(-?[\d.]+) dBFS", e)
    tp = float(m[-1]) if m else None
    return lufs, tp


def with_rules(row):
    row["rules"] = {
        "wpm": bool(row["wpm"] is not None and 120 <= row["wpm"] <= 145),
        "loudness": bool(row["lufs"] is not None and abs(row["lufs"] + 16) <= 1),
        "truePeak": bool(row["tp"] is not None and row["tp"] < -1.5),
        "gap": bool(row["gap"] <= 0.5),
        "padding": bool(row["startPad"] <= 0.2 and row["endPad"] <= 0.2),
        "clipping": bool(row["clipped"] == 0),
    }
    row["pass"] = bool(all(row["rules"].values()))
    return row


def measure_array(x, words):
    duration = len(x) / SR
    lufs, tp = loudness_from_pcm(x)
    start_pad, end_pad, gap = silence_metrics(x, duration)
    clipped = int(np.count_nonzero(np.abs(x) >= CLIP_LEVEL))
    wpm = round(words / duration * 60, 2) if duration > 0 and words else None
    return with_rules({
        "seconds": round(duration, 3),
        "words": int(words),
        "wpm": wpm,
        "lufs": round(lufs, 2) if lufs is not None else None,
        "tp": round(tp, 2) if tp is not None else None,
        "clipped": clipped,
        "gap": round(gap, 3),
        "startPad": round(start_pad, 3),
        "endPad": round(end_pad, 3),
    })


def measure_file(item):
    return item["key"], measure_array(decode(item["path"]), item.get("words", 0))


def measure_lesson(item):
    return item["key"], measure_array(decode_concat(item["files"]), item.get("words", 0))


def main():
    data = json.load(sys.stdin)
    out = {"files": {}, "lessons": {}}
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
        for key, row in ex.map(measure_file, data.get("files", [])):
            out["files"][key] = row
        for key, row in ex.map(measure_lesson, data.get("lessons", [])):
            out["lessons"][key] = row
    json.dump(out, sys.stdout)


if __name__ == "__main__":
    main()
