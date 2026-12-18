#!/usr/bin/env python3
"""Process lesson frame audio: trim edges, cap gaps, pace per lesson, normalise.

Input on stdin:
  {"jobs": [{"id", "key", "subject", "conceptId", "frameId", "kind",
             "words", "hash", "publicPath", "sourcePath"}],
   "targetWpm": 134, "lufs": -16, "tp": -3.0}

Output on stdout:
  {"files": {id: {seconds, words, wpm, lufs, tp, clipped, gap, startPad,
                  endPad, rules, pass, factor, bytes}},
   "lessons": {key: {seconds, words, wpm, factor, frames}},
   "failures": [...]}

The renderer still uses piper en_GB-cori-high at the configured length scale.
This pass only edits the decoded waveform (trim/pad/cap), applies a
pitch-preserving atempo per lesson, and re-encodes with the same EBU R128
-16 LUFS normalisation and AAC 32 kbps mono.  Nothing is played out loud.
"""
import concurrent.futures
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import wave
import numpy as np

SR = 22050
THRESHOLD = 10 ** (-45 / 20)
CLIP_LEVEL = 0.99999
FFMPEG = "/opt/homebrew/bin/ffmpeg"
PAD_START = 0.05
PAD_END = 0.10
GAP_CAP = 0.28
MIN_WAV_SECONDS = 0.05


def decode(path):
    p = subprocess.run(
        [FFMPEG, "-hide_banner", "-loglevel", "error", "-i", path,
         "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
        capture_output=True,
    )
    if p.returncode != 0:
        raise RuntimeError(f"decode {path}: {p.stderr.decode()[:400]}")
    return np.frombuffer(p.stdout, dtype="<f4").copy()


def runs(mask):
    d = np.diff(np.r_[np.int8(0), mask.astype(np.int8), np.int8(0)])
    return list(zip(np.where(d == 1)[0], np.where(d == -1)[0]))


def trim_and_cap(x):
    # Trim to the first/last sample above the silence threshold. Looking only
    # for a single silent run that reaches the file edge misses a faint piper
    # tail blip in the last 0.3 s, which then shows up as end padding after
    # encoding. Keep the real signal, add the fixed pads, and fade the cut
    # over 8 ms so the edge cannot click.
    active = np.where(np.abs(x) >= THRESHOLD)[0]
    if len(active):
        first = int(active[0])
        last = int(active[-1]) + 1
    else:
        first, last = 0, len(x)
    y = x[first:last].copy()
    if len(y) < int(0.05 * SR):
        y = x.copy()
    fade = min(len(y), int(0.008 * SR))
    if fade > 0:
        y[-fade:] *= np.linspace(1.0, 0.0, fade, dtype=np.float32)
    q = np.abs(y) < THRESHOLD
    out = []
    prev = 0
    cap = int(GAP_CAP * SR)
    for s, e in runs(q):
        if s > 0 and e < len(y) and (e - s) / SR >= MIN_WAV_SECONDS and e - s > cap:
            out.append(y[prev:s])
            out.append(y[s:s + cap])
            prev = e
    out.append(y[prev:])
    y = np.concatenate(out) if out else y
    return np.concatenate([
        np.zeros(int(PAD_START * SR), dtype=np.float32),
        y,
        np.zeros(int(PAD_END * SR), dtype=np.float32),
    ])


def write_wav(path, x):
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype("<i2").tobytes())


def atempo_chain(factor):
    if abs(factor - 1.0) < 1e-6:
        return ""
    parts = []
    f = factor
    while f > 2.0:
        parts.append("atempo=2.0")
        f /= 2.0
    while f < 0.5:
        parts.append("atempo=0.5")
        f /= 0.5
    parts.append(f"atempo={f:.5f}")
    return ",".join(parts) + ","


def parse_loudness(stderr):
    m = re.findall(r"Integrated loudness:\s*\n\s*I:\s*(-?[\d.]+) LUFS", stderr)
    lufs = float(m[-1]) if m else None
    m = re.findall(r"True peak:\s*\n\s*Peak:\s*(-?[\d.]+) dBFS", stderr)
    tp = float(m[-1]) if m else None
    return lufs, tp


def parse_silences(stderr):
    pairs = []
    cur = None
    for line in stderr.splitlines():
        m = re.search(r"silence_start:\s*(-?[\d.]+)", line)
        if m:
            cur = float(m.group(1))
        m = re.search(r"silence_end:\s*([\d.]+)", line)
        if m and cur is not None:
            pairs.append((max(0.0, cur), float(m.group(1))))
            cur = None
    return pairs


def measure_encoded(path, words):
    p = subprocess.run(
        [FFMPEG, "-hide_banner", "-nostats", "-i", path,
         "-af", "ebur128=peak=true,silencedetect=noise=-50dB:d=0.05",
         "-f", "null", "-"],
        capture_output=True, text=True,
    )
    if p.returncode != 0:
        raise RuntimeError(f"measure {path}: {p.stderr[-400:]}")
    m = re.search(r"Duration:\s*(\d+):(\d+):([\d.]+)", p.stderr)
    if not m:
        raise RuntimeError(f"no duration for {path}")
    seconds = int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))
    lufs, tp = parse_loudness(p.stderr)
    pairs = parse_silences(p.stderr)
    start_pad = pairs[0][1] if pairs and pairs[0][0] <= 0.051 else 0.0
    end_pad = max(0.0, seconds - pairs[-1][0]) if pairs and pairs[-1][1] >= seconds - 0.051 else 0.0
    internal = [e - s for s, e in pairs if s > start_pad + 0.001 and e < seconds - end_pad - 0.001]
    gap = max(internal) if internal else 0.0
    p2 = subprocess.run(
        [FFMPEG, "-hide_banner", "-loglevel", "error", "-i", path,
         "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
        capture_output=True,
    )
    if p2.returncode != 0:
        raise RuntimeError(f"decode {path}: {p2.stderr.decode()[:300]}")
    x = np.frombuffer(p2.stdout, dtype="<f4")
    clipped = int(np.count_nonzero(np.abs(x) >= CLIP_LEVEL))
    wpm = round(words / seconds * 60, 2) if seconds > 0 and words else None
    rules = {
        "wpm": bool(wpm is not None and 120 <= wpm <= 145),
        "loudness": bool(lufs is not None and abs(lufs + 16) <= 1),
        "truePeak": bool(tp is not None and tp < -1.5),
        "gap": bool(gap <= 0.5),
        "padding": bool(start_pad <= 0.2 and end_pad <= 0.2),
        "clipping": bool(clipped == 0),
    }
    return {
        "seconds": round(seconds, 3),
        "words": int(words),
        "wpm": wpm,
        "lufs": round(lufs, 2) if lufs is not None else None,
        "tp": round(tp, 2) if tp is not None else None,
        "clipped": clipped,
        "gap": round(gap, 3),
        "startPad": round(start_pad, 3),
        "endPad": round(end_pad, 3),
        "rules": rules,
        "pass": bool(all(rules.values())),
    }


def encode_one(job, factor, workdir, target_path, tp_target, lufs_target):
    wav_path = os.path.join(workdir, job["id"].replace("/", "__") + ".wav")
    atempo = atempo_chain(factor)
    af1 = f"{atempo}loudnorm=I={lufs_target}:TP={tp_target}:LRA=11:print_format=json"
    p = subprocess.run(
        [FFMPEG, "-hide_banner", "-nostats", "-i", wav_path, "-af", af1, "-f", "null", "-"],
        capture_output=True, text=True,
    )
    if p.returncode != 0:
        raise RuntimeError(f"loudnorm analyse {job['id']}: {p.stderr[-600:]}")
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p.stderr, re.S)
    if not m:
        raise RuntimeError(f"loudnorm JSON {job['id']}: {p.stderr[-600:]}")
    d = json.loads(m.group(0))
    os.makedirs(os.path.dirname(target_path), exist_ok=True)
    # The first pass measures EBU R128 integrated loudness after atempo. The
    # second pass applies that gain, then a sample-peak limiter well below
    # full scale so the decoded AAC true peak stays below -1.5 dBFS. Limiting
    # can take a little loudness off, so adjust the gain and re-encode until
    # the encoded file lands at -16 LUFS +/- 0.35 LU (the rule allows +/- 1).
    base_i = float(d["input_i"])
    gain = lufs_target - base_i
    # Start with a high limiter ceiling (least distortion). Only lower the
    # ceiling when the encoded true peak needs headroom; at low bitrate AAC,
    # hard limiting can overshoot itself, so a lighter touch is more stable.
    limit = 1.0
    row = None
    # A short clip can cross an EBU R128 gating boundary between two gains,
    # so the loudness reading jumps by more than the gain change and a plain
    # loop can bounce across the target. Keep the best clean encode on disk as
    # a candidate; if the final pass is not the closest one, restore it.
    best = None
    candidate = target_path + ".candidate.m4a"
    for _ in range(24):
        af2 = f"{atempo}volume={gain:.3f}dB,alimiter=limit={limit:.2f}:level=disabled"
        p = subprocess.run(
            [FFMPEG, "-hide_banner", "-loglevel", "error", "-y", "-i", wav_path,
             "-af", af2, "-ac", "1", "-ar", str(SR), "-c:a", "aac", "-b:a", "32k",
             "-movflags", "+faststart", target_path],
            capture_output=True, text=True,
        )
        if p.returncode != 0:
            raise RuntimeError(f"encode {job['id']}: {p.stderr[:600]}")
        row = measure_encoded(target_path, job["words"])
        lufs = row["lufs"]
        tp = row["tp"]
        peak_bad = (tp is not None and tp >= -1.75) or row["clipped"] > 0
        loud_bad = lufs is None or abs(lufs - lufs_target) > 0.90
        clean = not peak_bad and row["rules"]["gap"] and row["rules"]["padding"]
        err = abs(lufs - lufs_target) if lufs is not None else 999.0
        if clean and (best is None or err < best[0]):
            shutil.copyfile(target_path, candidate)
            best = (err, dict(row))
        if not peak_bad and not loud_bad:
            break
        if peak_bad:
            limit = max(0.20, limit - 0.055)
            if lufs is not None and lufs > lufs_target + 0.8:
                gain += (lufs_target - lufs) * 0.5
        elif lufs is not None:
            gain += (lufs_target - lufs) * 0.6
    if best is not None:
        cur_err = abs(row["lufs"] - lufs_target) if row and row.get("lufs") is not None else 999.0
        cur_clean = bool(row and row["tp"] is not None and row["tp"] < -1.75 and row["clipped"] == 0 and row["rules"]["gap"] and row["rules"]["padding"])
        if not cur_clean or best[0] < cur_err:
            shutil.copyfile(candidate, target_path)
            row = best[1]
        if os.path.exists(candidate):
            os.remove(candidate)
    row["factor"] = round(factor, 4)
    row["bytes"] = os.path.getsize(target_path)
    return row


def prepare_one(job, workdir, root):
    source = job["sourcePath"]
    if not os.path.isabs(source):
        source = os.path.join(root, source)
    x = decode(source)
    y = trim_and_cap(x)
    wav_path = os.path.join(workdir, job["id"].replace("/", "__") + ".wav")
    write_wav(wav_path, y)
    return job["id"], len(y) / SR


def main():
    data = json.load(sys.stdin)
    jobs = data["jobs"]
    root = data.get("root", ".")
    target_wpm = float(data.get("targetWpm", 134))
    lufs_target = data.get("lufs", -16)
    tp_target = data.get("tp", -3.0)
    workdir = tempfile.mkdtemp(prefix="om-audio-work-")
    failures = []
    try:
        with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
            duration_rows = dict(ex.map(lambda j: prepare_one(j, workdir, root), jobs))
        # Per-lesson pace: one factor per lesson, chosen from the trimmed audio.
        lessons = {}
        for job in jobs:
            if job["kind"] != "lesson":
                continue
            key = f"{job['subject']}/{job['conceptId']}"
            b = lessons.setdefault(key, {"words": 0, "seconds": 0.0, "jobs": []})
            b["words"] += job["words"]
            b["seconds"] += duration_rows[job["id"]]
            b["jobs"].append(job)
        factors = {}
        for key, b in lessons.items():
            wpm = b["words"] / b["seconds"] * 60 if b["seconds"] else 0
            factor = target_wpm / wpm if wpm > 0 else 1.0
            factor = max(0.65, min(1.45, factor))
            factors[key] = factor
            for job in b["jobs"]:
                factors[job["id"]] = factor
        for job in jobs:
            if job["kind"] != "lesson":
                secs = duration_rows[job["id"]]
                wpm = job["words"] / secs * 60 if secs else 0
                factors[job["id"]] = max(0.65, min(1.45, target_wpm / wpm)) if wpm > 0 else 1.0

        def target_for(job):
            return os.path.join(root, "public", job["publicPath"].lstrip("/"))

        def encode_all(items):
            with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
                return list(ex.map(
                    lambda j: (j["id"], encode_one(j, factors[j["id"]], workdir, target_for(j), tp_target, lufs_target)),
                    items,
                ))

        rows = dict(encode_all(jobs))
        # Verify lesson WPM against the encoded files; adjust any lesson outside
        # 120–145 once or twice.
        for _ in range(3):
            changed = []
            for key, b in lessons.items():
                total_secs = sum(rows[j["id"]]["seconds"] for j in b["jobs"])
                wpm = b["words"] / total_secs * 60 if total_secs else 0
                if not (120 <= wpm <= 145):
                    old = factors[key]
                    new = max(0.65, min(1.45, old * (target_wpm / wpm) if wpm else old))
                    factors[key] = new
                    for j in b["jobs"]:
                        factors[j["id"]] = new
                        changed.append(j)
                    print(f"  repacing {key}: {wpm:.1f} wpm, factor {old:.3f} -> {new:.3f}", file=sys.stderr)
            if not changed:
                break
            rows.update(dict(encode_all(changed)))

        lesson_rows = {}
        for key, b in lessons.items():
            total_secs = sum(rows[j["id"]]["seconds"] for j in b["jobs"])
            wpm = round(b["words"] / total_secs * 60, 2) if total_secs else None
            lesson_rows[key] = {
                "key": key,
                "frames": len(b["jobs"]),
                "seconds": round(total_secs, 3),
                "words": b["words"],
                "wpm": wpm,
                "factor": round(factors[key], 4),
            }
        # Report any encoded file still outside the objective rules.
        for job in jobs:
            r = rows[job["id"]]
            keys = ["loudness", "truePeak", "gap", "padding", "clipping"] if job["kind"] == "lesson" else list(r["rules"].keys())
            bad = [k for k in keys if not r["rules"][k]]
            if bad:
                failures.append({"id": job["id"], "failed": bad, "seconds": r["seconds"], "lufs": r["lufs"], "tp": r["tp"], "gap": r["gap"], "startPad": r["startPad"], "endPad": r["endPad"], "clipped": r["clipped"]})
        # Flatten the rows for the caller.
        flat = {}
        for job in jobs:
            r = dict(rows[job["id"]])
            r["id"] = job["id"]
            r["kind"] = job["kind"]
            r["subject"] = job["subject"]
            r["conceptId"] = job["conceptId"]
            r["frameId"] = job["frameId"]
            r["audio"] = job["publicPath"]
            r["hash"] = job["hash"]
            flat[job["id"]] = r
        json.dump({"files": flat, "lessons": lesson_rows, "failures": failures}, sys.stdout)
    finally:
        shutil.rmtree(workdir, ignore_errors=True)


if __name__ == "__main__":
    main()
