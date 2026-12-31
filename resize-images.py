#!/usr/bin/env python3
"""Resize a source photo into desktop and mobile versions using image-dimensions.json."""
import argparse
import json
import os
import sys
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Pillow is required. Install with: pip install pillow")

SCRIPT_DIR = Path(__file__).resolve().parent
DEFAULT_JSON = SCRIPT_DIR / "image-dimensions.json"


def parse_dims(dim_str: str) -> tuple[int, int]:
    w, h = dim_str.lower().split("x")
    return int(w.strip()), int(h.strip())


def find_slot(config: dict, page: str, slot: str) -> dict:
    pages = config.get("pages", {})
    if page not in pages:
        sys.exit(f"Unknown page '{page}'. Available: {', '.join(pages.keys())}")
    for entry in pages[page].get("images", []):
        if entry["slot"] == slot:
            return entry
    available = ", ".join(e["slot"] for e in pages[page].get("images", []))
    sys.exit(f"Unknown slot '{slot}' on page '{page}'. Available: {available}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate desktop & mobile resized images from image-dimensions.json")
    parser.add_argument("input", nargs="?", help="Path to source image")
    parser.add_argument("--page", help="Page name: home | location | tour")
    parser.add_argument("--slot", help="Image slot name from image-dimensions.json")
    parser.add_argument("--out", default=str(SCRIPT_DIR / "resized"), help="Output directory")
    parser.add_argument("--format", default="webp", choices=["webp", "jpg", "png"], help="Output format (default: webp)")
    parser.add_argument("--quality", type=int, default=85, help="Output quality 1-100 (default: 85)")
    parser.add_argument("--config", default=str(DEFAULT_JSON), help="Path to image-dimensions.json")
    parser.add_argument("--list", action="store_true", help="List all available page/slot pairs")
    args = parser.parse_args()

    with open(args.config, "r", encoding="utf-8") as f:
        config = json.load(f)

    if args.list or not args.input:
        for page, info in config.get("pages", {}).items():
            print(f"\n[{page}] ({info.get('file', '')})")
            for img in info.get("images", []):
                print(f"  - {img['slot']:28s} desktop: {img['desktop_dimensions']:10s} mobile: {img['mobile_dimensions']}")
        return

    if not args.page or not args.slot:
        sys.exit("Please provide --page and --slot (use --list to see options).")

    spec = find_slot(config, args.page, args.slot)
    dw, dh = parse_dims(spec["desktop_dimensions"])
    mw, mh = parse_dims(spec["mobile_dimensions"])

    src_path = Path(args.input).expanduser().resolve()
    if not src_path.exists():
        sys.exit(f"File not found: {src_path}")

    out_dir = Path(args.out).expanduser().resolve()
    out_dir.mkdir(parents=True, exist_ok=True)

    with Image.open(src_path) as im:
        im = ImageOps.exif_transpose(im)
        if args.format == "jpg" and im.mode in ("RGBA", "P"):
            im = im.convert("RGB")

        stem = f"{args.page}-{args.slot}-{src_path.stem}"
        for label, size in (("desktop", (dw, dh)), ("mobile", (mw, mh))):
            fitted = ImageOps.fit(im, size, method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))
            ext = "jpg" if args.format == "jpg" else args.format
            out_path = out_dir / f"{stem}-{label}.{ext}"
            save_kwargs = {"quality": args.quality} if ext in ("webp", "jpg") else {}
            fitted.save(out_path, **save_kwargs)
            print(f"Saved {label:7s} ({size[0]}x{size[1]}): {out_path}")


if __name__ == "__main__":
    main()
