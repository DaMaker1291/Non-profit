#!/usr/bin/env python3
"""Render Amharic speech with Meta MMS-TTS for Amharic.

Model: facebook/mms-tts-amh (CC-BY-NC 4.0).
Requires: torch, transformers and uroman in the Python environment.
Reads a JSON list of {id, text, out} jobs and writes one 16 kHz mono WAV per
job. The Node renderer converts each WAV to mono AAC at 22.05 kHz / 32 kbps.
No audio is played on the machine.
"""
import argparse
import json
import os
import re
import sys
import time
import wave

import torch

torch.set_num_threads(int(os.environ.get("MMS_THREADS", "1")))
from transformers import AutoTokenizer, VitsModel

# Ethiopic and foreign punctuation that the MMS phonemiser should not have to
# guess. The page text is never changed; this is only the spoken input.
PUNCT = str.maketrans({
    "።": ".", "፣": ",", "፤": ";", "፦": ":", "፧": "?", "፡": " ",
    "፠": " ", "፨": " ", "፩": "1", "፪": "2", "፫": "3", "፬": "4", "፭": "5",
    "፮": "6", "፯": "7", "፰": "8", "፱": "9", "፲": "10",
    "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4",
    "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9",
    "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4",
    "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9",
    "⁻": "-", "⁺": "+", "×": " x ", "·": " ", "÷": " / ",
    "−": "-", "–": "-", "—": " ", "’": "'", "‘": "'", "“": '"', "”": '"',
    "\u00a0": " ", "\u200b": "", "\u200c": "", "\u200d": "", "\ufeff": "",
})


DIGIT_WORDS = ["ዜሮ", "አንድ", "ሁለት", "ሶስት", "አራት", "አምስት", "ስድስት", "ሰባት", "ስምንት", "ዘጠኝ"]


def speakable_notation(text: str) -> str:
    """Read a bare formula aloud in Amharic when the tokenizer has no letters.

    MMS-TTS keeps letters only. A frame whose caption is just notation (for
    example 2(-1) - 1 = -3.) would otherwise tokenise to nothing. This does not
    invent a lesson sentence: it spells the symbols that are already on screen.
    """
    out = []
    previous = ""
    for ch in text:
        if ch.isdigit():
            out.append(DIGIT_WORDS[int(ch)])
        elif ch in "-−":
            out.append("ሲቀንስ" if previous.isdigit() or previous in ")" else "አሉታዊ")
        elif ch == "=":
            out.append("እኩል ነው")
        elif ch in "+×":
            out.append("ጨምር" if ch == "+" else "ጊዜ")
        elif ch == "÷":
            out.append("ተካፈል")
        elif ch.isalpha():
            out.append(ch)
        if not ch.isspace():
            previous = ch
    return " ".join(out)


def normalize(text: str) -> str:
    text = str(text).translate(PUNCT)
    # Drop controls and symbols that carry no spoken value for the tokenizer.
    text = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--model", default="facebook/mms-tts-amh")
    ap.add_argument("--jobs", required=True)
    args = ap.parse_args()

    jobs = json.load(open(args.jobs, encoding="utf-8"))
    print(f"loading {args.model} for {len(jobs)} jobs", flush=True)
    tok = AutoTokenizer.from_pretrained(args.model)
    model = VitsModel.from_pretrained(args.model)
    device = os.environ.get("MMS_DEVICE", "cpu")
    model = model.to(device)
    model.eval()
    rate = int(model.config.sampling_rate)
    started = time.time()
    done = 0
    errors = []
    for job in jobs:
        text = normalize(job.get("text", ""))
        if not text:
            errors.append((job["id"], "empty text"))
            continue
        try:
            inputs = tok(text, return_tensors="pt").to(device)
            if inputs["input_ids"].shape[1] == 0:
                notation = speakable_notation(text)
                if not notation:
                    raise ValueError("tokenizer produced an empty sequence")
                inputs = tok(notation, return_tensors="pt").to(device)
            if inputs["input_ids"].shape[1] == 0:
                raise ValueError("tokenizer produced an empty sequence after notation spelling")
            with torch.no_grad():
                waveform = model(**inputs).waveform
            arr = (waveform.squeeze().cpu().numpy() * 32767).astype("int16")
            if arr.size == 0:
                raise ValueError("empty waveform")
            os.makedirs(os.path.dirname(job["out"]), exist_ok=True)
            with wave.open(job["out"], "wb") as w:
                w.setnchannels(1)
                w.setsampwidth(2)
                w.setframerate(rate)
                w.writeframes(arr.tobytes())
            done += 1
            if done % 25 == 0 or done == len(jobs):
                print(f"  synthesised {done}/{len(jobs)} in {time.time() - started:.1f}s", flush=True)
        except Exception as exc:  # report the real failure, never a fake clip
            # One real retry with only Ethiopic/Latin/digits/basic punctuation.
            try:
                safe = re.sub(r"[^0-9A-Za-z\u1200-\u137F\s.,?!:;()/+=\-]", " ", text)
                safe = re.sub(r"\s+", " ", safe).strip()
                if not safe or safe == text:
                    raise
                inputs = tok(safe, return_tensors="pt").to(device)
                if inputs["input_ids"].shape[1] == 0:
                    raise ValueError("tokenizer produced an empty sequence after cleaning")
                with torch.no_grad():
                    waveform = model(**inputs).waveform
                arr = (waveform.squeeze().cpu().numpy() * 32767).astype("int16")
                if arr.size == 0:
                    raise ValueError("empty waveform after cleaning")
                os.makedirs(os.path.dirname(job["out"]), exist_ok=True)
                with wave.open(job["out"], "wb") as w:
                    w.setnchannels(1)
                    w.setsampwidth(2)
                    w.setframerate(rate)
                    w.writeframes(arr.tobytes())
                done += 1
                if done % 25 == 0 or done == len(jobs):
                    print(f"  synthesised {done}/{len(jobs)} in {time.time() - started:.1f}s", flush=True)
            except Exception as exc2:
                errors.append((job["id"], f"{type(exc).__name__}: {exc} / retry: {type(exc2).__name__}: {exc2}"))
                print(f"ERROR {job['id']}: {errors[-1][1]}", flush=True)

    if errors:
        print(f"MMS_FAILURES {len(errors)}", flush=True)
        for job_id, message in errors[:20]:
            print(f"  {job_id}: {message}", flush=True)
        return 1
    print(f"MMS_OK {done} files rate={rate}Hz in {time.time() - started:.1f}s", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
