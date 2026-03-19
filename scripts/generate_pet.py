#!/usr/bin/env python3
import sys
from pathlib import Path

SVG = """<svg width=\"96\" height=\"96\" viewBox=\"0 0 96 96\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">
  <rect x=\"8\" y=\"8\" width=\"80\" height=\"80\" rx=\"18\" fill=\"#A0D2DB\" stroke=\"#1F1F1F\" stroke-width=\"4\"/>
  <circle cx=\"36\" cy=\"40\" r=\"6\" fill=\"#1F1F1F\"/>
  <circle cx=\"60\" cy=\"40\" r=\"6\" fill=\"#1F1F1F\"/>
  <path d=\"M32 62C40 70 56 70 64 62\" stroke=\"#1F1F1F\" stroke-width=\"4\" stroke-linecap=\"round\"/>
  <path d=\"M28 20L36 10\" stroke=\"#1F1F1F\" stroke-width=\"4\" stroke-linecap=\"round\"/>
  <path d=\"M68 20L60 10\" stroke=\"#1F1F1F\" stroke-width=\"4\" stroke-linecap=\"round\"/>
</svg>
"""


def main() -> int:
    if len(sys.argv) != 2:
        print("Usage: generate_pet.py <output-path>")
        return 1
    output = Path(sys.argv[1])
    output.write_text(SVG, encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
