"""Build transparent cutouts from the local Commons preview archive.

The original manifest retains source and license information. This produces
review candidates only; src/approved-cutouts.json is a separate hand-reviewed
allowlist. Run with U2NET_HOME=.models .venv/bin/python scripts/curate-cutouts.py.
"""
import io
import json
import os
import re
from pathlib import Path

from PIL import Image
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parents[1]
SOURCE = json.loads((ROOT / "src/commons-art.json").read_text())
OUT = ROOT / "cutout-candidates"
OUT.mkdir(exist_ok=True)

FLORAL = re.compile(r"rose|peon|tulip|orchid|lil|flower|floral|bouquet|hydrangea|popp|dais|anemone|camellia|magnolia|wisteria|iris|blossom|botanic|carnation|hibiscus|sunflower|lavender|gardenia|jasmine|lotus|marigold|chrysanthemum|pansy|violet|ranunculus|dahlia|geranium|primrose|rhododendron|azalea|foliage|fern|leaf|leaves|vine", re.I)
CUTE = re.compile(r"butterfl|bow|ribbon|heart|lace|cherub|dove|swallow|hummingbird|moth|ornament|wreath|garland|flourish|bird of paradise", re.I)
REJECT = re.compile(r"price.list|catalog|magazine|journal|album|book|encyclop|pages?|frontispiece|cover|chapter|postcard|photograph|portrait|museum|exhibition|park|garden in|tree in|growing|planted|potting|fossil|skeleton|anatom|specimen|plate [0-9]|pl\.|vol\.|figure [0-9]|fig\.|newspaper|advertis|stamp|logo|flag|emblem|coat of arms|test pattern|map|plan|diagram|sculpture|ceramic|porcelain|dish|vase|textile|wallpaper|fashion|dress|christmas|201[0-9]|202[0-9]|uploaded|scan|cropped page", re.I)

session = new_session("u2netp")
approved = []
counts = {"candidates": 0, "approved": 0, "rejected_mask": 0}
for asset in SOURCE:
    name = asset["name"]
    if asset["transparent"]:
        continue
    subject = FLORAL if asset["kind"] == "Floral archive" else CUTE
    if not subject.search(name) or REJECT.search(name):
        continue
    src = ROOT / "public/previews" / Path(asset["url"]).name
    if not src.exists():
        continue
    counts["candidates"] += 1
    try:
        im = Image.open(src).convert("RGB")
        if min(im.size) < 130:
            continue
        buf = io.BytesIO()
        im.save(buf, format="PNG")
        result = Image.open(io.BytesIO(remove(buf.getvalue(), session=session))).convert("RGBA")
    except Exception:
        continue
    alpha = result.getchannel("A")
    # Exclude whole prints, near-empty masks and weak outlines. A usable cutout
    # should have transparent corners and a substantial central subject.
    opaque = sum(1 for v in alpha.resize((64, 64)).getdata() if v > 96)
    fraction = opaque / 4096
    corners = [alpha.getpixel((x, y)) for x in (0, alpha.width-1) for y in (0, alpha.height-1)]
    if not 0.045 <= fraction <= 0.72 or max(corners) > 40:
        counts["rejected_mask"] += 1
        continue
    bbox = alpha.getbbox()
    if bbox is None:
        continue
    pad = max(8, int(max(result.size) * 0.035))
    result = result.crop((max(0, bbox[0]-pad), max(0, bbox[1]-pad), min(result.width, bbox[2]+pad), min(result.height, bbox[3]+pad)))
    dst = OUT / f"{asset['id']}.png"
    result.save(dst, optimize=True)
    approved.append(asset["id"])
    counts["approved"] += 1
    if counts["candidates"] % 100 == 0:
        print(counts, flush=True)

(ROOT / "candidate-cutouts.json").write_text(json.dumps(approved, indent=2) + "\n")
print(counts)
