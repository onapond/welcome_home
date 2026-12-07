#!/usr/bin/env python3
"""python3 scripts/fonts/build-chungpa-sans.py <folder with the two source TTFs>

Vendors the site font into the repo so pages never load a font from a CDN.

Source: Gmarket Sans (eBay Korea, SIL Open Font License 1.1) — the font the old
church site (WebChurch) used. Download "GmarketSansTTF.zip" from
https://corp.gmarket.com/fonts/ and pass the folder that holds
GmarketSansTTFMedium.ttf and GmarketSansTTFBold.ttf.

The files are cut into the same unicode-range slices as Pretendard
(src/app/fonts/pretendard.css), so browsers fetch only the slices a page shows
instead of 2.4 MB per weight. Cutting a font is a "Modified Version" under the
OFL, and "Gmarket Sans Font" is a Reserved Font Name, so the slices carry the
name "Chungpa Sans" (copyright and licence records are kept).

Writes:
  public/fonts/chungpa-sans/<version>/*.woff2   one file per weight and slice
  public/fonts/chungpa-sans/<version>/OFL.txt   licence text from the source font
  src/app/fonts/chungpa-sans.css                @font-face rules
  src/app/fonts/chungpa-sans.ts                 preload URLs used by src/app/layout.tsx
<version> is a short sha256 of the whole set, so URLs change when a file changes
(next.config.ts serves /fonts/ as immutable).

Needs fonttools and brotli:  pip install fonttools brotli
Commit the output.
"""
import hashlib
import re
import shutil
import sys
import tempfile
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

REPO = Path(__file__).resolve().parents[2]
FONT_ROOT = REPO / "public/fonts/chungpa-sans"
RANGES_CSS = REPO / "src/app/fonts/pretendard.css"
CSS_FILE = REPO / "src/app/fonts/chungpa-sans.css"
TS_FILE = REPO / "src/app/fonts/chungpa-sans.ts"
PUBLIC_PREFIX = "/fonts/chungpa-sans"
FAMILY = "Chungpa Sans"

# CSS weight -> source file. The site asks for 400/500 (Medium) and 600/700 (Bold);
# the browser picks the nearest declared weight.
WEIGHTS = {500: ("GmarketSansTTFMedium.ttf", "Medium"), 700: ("GmarketSansTTFBold.ttf", "Bold")}

# The slice preloaded on every page: the one holding the most characters of
# this text (menu, headings and buttons every visitor sees first).
PRELOAD_SAMPLE = (
    "청파중앙교회 교회소개 예배 찬양 교회앨범 교회소식 새가족 소개 및 비전 교회연혁 섬기는 분들 공동체 "
    "예배시간 오시는길 주일예배 금요예배 청파앨범 특별영상 주보 온라인헌금 안내 문의 서울 용산구 청파로"
)


def parse_ranges(css: str):
    """[(slice number, 'U+..., U+...', {codepoints})] in file order."""
    out = []
    for m in re.finditer(r"pretendard-(\d+)\.woff2[^}]*?unicode-range:([^}]+)}", css):
        cps = set()
        for part in m.group(2).split(","):
            lo, _, hi = part.strip()[2:].partition("-")
            cps.update(range(int(lo, 16), int(hi or lo, 16) + 1))
        out.append((m.group(1), m.group(2).strip(), cps))
    return out


def rename(font: TTFont, style: str) -> None:
    ps = f"{FAMILY.replace(' ', '')}-{style}"
    values = {1: FAMILY, 2: style, 3: f"{ps};subset", 4: f"{FAMILY} {style}", 6: ps, 16: FAMILY, 17: style}
    for rec in list(font["name"].names):
        if rec.nameID in values:
            font["name"].setName(values[rec.nameID], rec.nameID, rec.platformID, rec.platEncID, rec.langID)


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    src_dir = Path(sys.argv[1])
    slices = parse_ranges(RANGES_CSS.read_text(encoding="utf-8"))
    if not slices:
        sys.exit(f"no unicode-range rules found in {RANGES_CSS}")

    staging = Path(tempfile.mkdtemp(prefix=".staging-", dir=FONT_ROOT.parent))
    rules = []  # (weight, slice number, range text)
    licence = None
    for weight, (file_name, style) in WEIGHTS.items():
        source = src_dir / file_name
        cmap = set(TTFont(source).getBestCmap())
        for number, range_text, cps in slices:
            wanted = sorted(cps & cmap)
            if not wanted:
                continue
            options = subset.Options()
            options.flavor = "woff2"
            options.layout_features = ["*"]
            options.name_IDs = [0, 1, 2, 3, 4, 6, 13, 14, 16, 17]
            options.notdef_outline = True
            font = subset.load_font(str(source), options)
            if licence is None:
                licence = font["name"].getDebugName(13)
            rename(font, style)
            sub = subset.Subsetter(options)
            sub.populate(unicodes=wanted)
            sub.subset(font)
            subset.save_font(font, str(staging / f"chungpa-sans-{weight}-{number}.woff2"), options)
            rules.append((weight, number, range_text))
        print(f"{style}: {sum(1 for r in rules if r[0] == weight)} slices")

    notice = (
        f'"{FAMILY}" is Gmarket Sans (Copyright (c) 2019 eBay Korea Co., Ltd., www.gmarket.co.kr) cut into\n'
        "unicode-range slices and renamed, as the licence below requires for modified versions.\n"
        "Built by scripts/fonts/build-chungpa-sans.py.\n\n"
    )
    (staging / "OFL.txt").write_text(notice + (licence or "").replace("\r\n", "\n"), encoding="utf-8")

    digest = hashlib.sha256()
    for f in sorted(staging.iterdir()):
        digest.update(f.name.encode())
        digest.update(f.read_bytes())
    version = digest.hexdigest()[:12]

    target = FONT_ROOT / version
    FONT_ROOT.mkdir(parents=True, exist_ok=True)
    if target.exists():
        shutil.rmtree(target)
    staging.rename(target)
    for old in FONT_ROOT.iterdir():
        if old != target:
            shutil.rmtree(old)

    base = f"{PUBLIC_PREFIX}/{version}"
    css = [
        f"/* {FAMILY} = Gmarket Sans (SIL Open Font License 1.1 — public{base}/OFL.txt), renamed and cut into slices.",
        "   Generated by scripts/fonts/build-chungpa-sans.py. Do not edit by hand.",
        "   One file per weight and unicode-range slice: browsers fetch only the slices a page uses. */",
    ]
    for weight, number, range_text in rules:
        # 제목(굵게 700)은 대체 글꼴로 먼저 보였다가 크기가 바뀌지 않게 block, 본문(500)은 바로 보이게 swap
        # (11/28 「제목 글꼴만 font-display:block」을 한 글꼴에 옮긴 것).
        display = "block" if weight == 700 else "swap"
        css.append(
            f'@font-face{{font-family:"{FAMILY}";font-style:normal;font-weight:{weight};font-display:{display};'
            f'src:url({base}/chungpa-sans-{weight}-{number}.woff2) format("woff2");unicode-range:{range_text}}}'
        )
    CSS_FILE.write_text("\n".join(css) + "\n", encoding="utf-8")

    sample = {ord(c) for c in PRELOAD_SAMPLE}
    best = max(slices, key=lambda s: len(s[2] & sample))[0]
    TS_FILE.write_text(
        "// Generated by scripts/fonts/build-chungpa-sans.py. Do not edit by hand.\n"
        "// Same version folder as the @font-face rules in ./chungpa-sans.css.\n"
        f'export const CHUNGPA_SANS_PRELOAD = ["{base}/chungpa-sans-700-{best}.woff2", "{base}/chungpa-sans-500-{best}.woff2"];\n',
        encoding="utf-8",
    )
    total = sum(f.stat().st_size for f in target.glob("*.woff2"))
    print(f"version {version}: {len(rules)} files, {total / 1024:.0f} KB, preload slice {best}")


if __name__ == "__main__":
    main()
