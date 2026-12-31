#!/usr/bin/env python3
"""Batch-process raw images into separate desktop/ and mobile/ WebP folders using image-dimensions.json."""
import argparse
import json
import re
import sys
from pathlib import Path
from PIL import Image, ImageOps

SCRIPT_DIR = Path(__file__).resolve().parent
DEFAULT_JSON = SCRIPT_DIR / "image-dimensions.json"
IMG_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".heic", ".tif", ".tiff", ".bmp"}


def parse_dims(dim_str: str) -> tuple[int, int]:
    w, h = dim_str.lower().split("x")
    return int(w.strip()), int(h.strip())


def slugify(name: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-") or "image"


def load_spec(config: dict, page: str, slot: str) -> dict:
    for entry in config.get("pages", {}).get(page, {}).get("images", []):
        if entry["slot"] == slot:
            return entry
    sys.exit(f"Unknown page/slot: {page}/{slot}")


def process_one(src: Path, out_dir: Path, page: str, slot: str, spec: dict, quality: int) -> dict:
    dw, dh = parse_dims(spec["desktop_dimensions"])
    mw, mh = parse_dims(spec["mobile_dimensions"])
    stem = f"{page}-{slot}-{slugify(src.stem)}"

    desktop_dir = out_dir / "desktop"
    mobile_dir = out_dir / "mobile"
    desktop_dir.mkdir(parents=True, exist_ok=True)
    mobile_dir.mkdir(parents=True, exist_ok=True)

    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        d_path = desktop_dir / f"{stem}-desktop.webp"
        m_path = mobile_dir / f"{stem}-mobile.webp"

        ImageOps.fit(im, (dw, dh), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5)).save(
            d_path, "WEBP", quality=quality, method=6
        )
        ImageOps.fit(im, (mw, mh), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5)).save(
            m_path, "WEBP", quality=quality, method=6
        )

    return {
        "source": src.name,
        "page": page,
        "slot": slot,
        "desktop": {"file": str(d_path.relative_to(out_dir)), "dimensions": spec["desktop_dimensions"], "bytes": d_path.stat().st_size},
        "mobile": {"file": str(m_path.relative_to(out_dir)), "dimensions": spec["mobile_dimensions"], "bytes": m_path.stat().st_size},
    }


def main() -> None:
    p = argparse.ArgumentParser(description="Batch resize & compress images into desktop/ and mobile/ WebP folders.")
    p.add_argument("input_dir", help="Folder containing raw source images")
    p.add_argument("--out", default=str(SCRIPT_DIR / "processed-images"), help="Output folder")
    p.add_argument("--page", default="home", help="Default page (home | location | tour)")
    p.add_argument("--slot", default="hero_background", help="Default slot from image-dimensions.json")
    p.add_argument("--manifest", help="Optional JSON mapping file: [{\"file\": \"a.jpg\", \"page\": \"home\", \"slot\": \"hero_background\"}]")
    p.add_argument("--quality", type=int, default=82, help="WebP quality (default: 82)")
    p.add_argument("--config", default=str(DEFAULT_JSON), help="Path to image-dimensions.json")
    args = p.parse_args()

    with open(args.config, "r", encoding="utf-8") as f:
        config = json.load(f)

    in_dir = Path(args.input_dir).expanduser().resolve()
    out_dir = Path(args.out).expanduser().resolve()
    out_dir.mkdir(parents=True, exist_ok=True)

    results = []
    if args.manifest:
        with open(args.manifest, "r", encoding="utf-8") as f:
            entries = json.load(f)
        for e in entries:
            src = in_dir / e["file"]
            if not src.exists():
                print(f"SKIP (missing): {src}", file=sys.stderr)
                continue
            spec = load_spec(config, e["page"], e["slot"])
            rec = process_one(src, out_dir, e["page"], e["slot"], spec, args.quality)
            results.append(rec)
            print(f"OK {src.name} -> {e['page']}/{e['slot']}")
    else:
        spec = load_spec(config, args.page, args.slot)
        for src in sorted(in_dir.iterdir()):
            if src.is_file() and src.suffix.lower() in IMG_EXTS:
                rec = process_one(src, out_dir, args.page, args.slot, spec, args.quality)
                results.append(rec)
                print(f"OK {src.name} -> {args.page}/{args.slot}")

    manifest_out = out_dir / "manifest.json"
    with open(manifest_out, "w", encoding="utf-8") as f:
        json.dump({"count": len(results), "items": results}, f, indent=2)
    print(f"\nProcessed {len(results)} image(s) -> {out_dir}/desktop and {out_dir}/mobile")
    print(f"Manifest saved: {manifest_out}")


if __name__ == "__main__":
    main()
