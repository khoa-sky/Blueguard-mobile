"""Run against a dedicated Pixel 6 API 35 AVD. See KIEM-THU-ANDROID.md."""
import argparse
import csv
import io
import json
import subprocess
import time
from datetime import datetime
from pathlib import Path

import numpy as np
from PIL import Image

base = Path(__file__).resolve().parent
parser = argparse.ArgumentParser()
parser.add_argument("mode", choices=["smoke", "screens", "flows", "back"])
parser.add_argument("--serial", default="emulator-5554")
parser.add_argument("--port", type=int, default=8182)
parser.add_argument("--flow", choices=[f"F{i:02}" for i in range(1, 19)])
args = parser.parse_args()


def adb(*cmd):
    return subprocess.check_output(["adb", "-s", args.serial, *map(str, cmd)], timeout=45)


if adb("emu", "avd", "name").splitlines()[0].strip() != b"BLUEGUARD_API35":
    raise SystemExit("Wrong AVD")
for key, value in [("size", b"1080x2400"), ("density", b"420")]:
    if not adb("shell", "wm", key).strip().endswith(value):
        raise SystemExit("Unexpected " + key)
out = base.parents[1] / "qa-output" / datetime.now().strftime("%Y%m%d-%H%M%S-%f")
out.mkdir(parents=True)
print(out, flush=True)
adb("reverse", f"tcp:{args.port}", f"tcp:{args.port}")


def open_page(n, cold=False):
    if cold:
        adb("shell", "am", "force-stop", "host.exp.exponent")
    uri = f"exp://127.0.0.1:{args.port}/--/s{n:02}"
    adb("shell", "am", "start", "-a", "android.intent.action.VIEW", "-d", uri, "host.exp.exponent")


def mini(im):
    return np.asarray(im.resize((65, 141)), dtype=np.int16)[23:135]


refs = [Image.open(base / "figma" / f"{i}.png").convert("RGB").resize((390, 844))
        for i in range(1, 101)]
bank = np.stack([mini(im) for im in refs])
mask = np.ones((844, 390), bool)
mask[:44] = mask[820:] = False
mask[:143, 315:] = False
log = (out / "results.csv").open("w", encoding="utf-8-sig", newline="")
writer = csv.writer(log)
writer.writerow(["case", "action", "expected", "nearest", "match_delta32", "status", "evidence"])
issues = []


def record(case, action, expected, observed, score, status, file):
    writer.writerow([case, action, expected, observed, score, status, file])
    log.flush()
    print(case, expected, observed, score, status, flush=True)
    if status != "MATCH":
        issues.append(case)


def capture(case, expected, action, timeout=8, manual=False):
    deadline = time.monotonic() + timeout
    top = 0 if expected == 1 else 36
    while True:
        raw = adb("exec-out", "screencap", "-p")
        im = Image.open(io.BytesIO(raw))
        if im.size != (1080, 2400):
            raise SystemExit("Check portrait orientation and resolution")
        im = im.convert("RGB").crop((0, top, 1080, top + 2337)).resize((390, 844), Image.Resampling.LANCZOS)
        distances = np.abs(bank - mini(im)).mean((1, 2, 3))
        nearest = int(distances.argmin()) + 1
        matched = nearest == expected and distances.min() < 22
        if matched or manual or time.monotonic() >= deadline:
            break
        time.sleep(.4)
    file = case + ".png"
    (out / file).write_bytes(raw)
    score = ""
    if expected <= 100:
        delta = np.abs(np.asarray(im, dtype=np.int16) - np.asarray(refs[expected - 1], dtype=np.int16))
        score = round(float((delta.max(2)[mask] <= 32).mean()) * 100, 2)
    record(case, action, expected, nearest, score, "MATCH" if matched and not manual else "REVIEW", file)
    return matched


def tap(x, y):
    adb("shell", "input", "tap", x, y)
    time.sleep(.55)


def start(n, case):
    open_page(n, cold=True)
    time.sleep(3)
    if not capture(case, n, "Open route", 100):
        raise SystemExit("Check Metro, Expo Go and the screenshot before continuing")


if args.mode == "smoke":
    start(1, "S01")
    tap(540, 1950)
    capture("start", 2, "Bắt đầu")
    adb("shell", "input", "keyevent", 4)
    time.sleep(1)
    tap(540, 2145)
    capture("login", 3, "Tôi đã có tài khoản")
    open_page(1)
    time.sleep(1)
elif args.mode == "screens":
    start(1, "S01")
    for n in range(2, 101):
        open_page(n)
        time.sleep(.85 if n == 42 else 2.2)
        capture(f"S{n:02}", n, "Open route")
elif args.mode == "back":
    for system in (False, True):
        prefix = "system" if system else "app"
        start(21, prefix + "-home")
        for x, y, n in [(960, 2220, 99), (540, 1875, 100), (540, 2165, 3)]:
            tap(x, y)
            if not capture(f"{prefix}-{n}", n, "Tap"):
                raise SystemExit("Unexpected page before Back")
        if not system:
            tap(115, 235)
            capture("app-back", 1, "Back")
        else:
            adb("shell", "input", "keyevent", 4)
            time.sleep(2)
            activity = adb("shell", "dumpsys", "activity", "activities").decode(errors="replace")
            active = next((s.strip() for s in activity.splitlines() if "topResumedActivity=" in s), "")
            (out / "back.txt").write_text(active, encoding="utf8")
            record("system-back", "Back", "Launcher", active, "",
                   "MATCH" if "nexuslauncher" in active else "REVIEW", "back.txt")
else:
    steps = json.loads((base / "steps.json").read_text(encoding="utf8"))
    for s in steps:
        fid, page, target = s["flow"], s["page"], s["expected"]
        if args.flow and fid != args.flow:
            continue
        if s["step"] == 1:
            start(page, fid + "-00")
        if s["automatic"]:
            time.sleep(3.3)
        else:
            x, y = s["xy"]
            if page == 33 and target == 35:
                x, y = 331, 92
            if page == 41 and target == 50:
                x = 295
            tap(round(x * 1080 / 390), round(y * 1080 / 390) + (0 if page == 1 else 36))
        capture(f"{fid}-{s['step']:02}", target, s["name"], 4,
                manual=target > 100 or target == page or fid == "F01" and s["step"] >= 2)
log.close()
print("Review:", issues)
raise SystemExit(2 if issues else 0)
