"""Render tools/synthesis/solution.html to assets/solution_{en,vi}.png (3200x2060) with headless Chrome,
and copy them to docs/assets/img/ for the website.

Usage: python tools/render_synthesis.py
"""
import os
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML = ROOT / "tools" / "synthesis" / "solution.html"
CANDIDATES = [
    os.environ.get("CHROME", ""),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    shutil.which("google-chrome") or "",
    shutil.which("chromium") or "",
]


def main() -> None:
    chrome = next(c for c in CANDIDATES if c and Path(c).exists())
    for lang in ("en", "vi"):
        out = ROOT / "assets" / f"solution_{lang}.png"
        url = HTML.as_uri() + ("?lang=vi" if lang == "vi" else "")
        subprocess.run([chrome, "--headless=new", "--disable-gpu", "--hide-scrollbars",
                        "--window-size=1600,1030", "--force-device-scale-factor=2",
                        f"--screenshot={out}", url], check=True, capture_output=True)
        shutil.copy(out, ROOT / "docs" / "assets" / "img" / out.name)
        print("wrote", out.relative_to(ROOT), "+ docs copy")


if __name__ == "__main__":
    main()
