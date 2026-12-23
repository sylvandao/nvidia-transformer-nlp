"""Static checks for docs/: every local link and image exists, every data-i18n key has Vietnamese.

Usage: python tools/check_site.py
"""
import re
import sys
from pathlib import Path

DOCS = Path(__file__).resolve().parents[1] / "docs"


def main() -> int:
    html = (DOCS / "index.html").read_text()
    js = (DOCS / "assets" / "js" / "i18n.js").read_text()
    errors = []
    for ref in re.findall(r'(?:href|src|data-src-en|data-src-vi)="([^"#?]+)"', html):
        if not re.match(r"[a-z]+:", ref) and not (DOCS / ref).is_file():
            errors.append(f"missing file: {ref}")
    vi = set(re.findall(r"'([\w.]+)':", js)) | set(re.findall(r"\b(\w+):\s*'", js))
    errors += [f"no Vietnamese for: {k}" for k in sorted(set(re.findall(r'data-i18n="([^"]+)"', html)) - vi)]
    print("\n".join(errors) or "site OK: local files present, every data-i18n key translated")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
