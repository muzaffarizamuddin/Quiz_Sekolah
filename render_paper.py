"""Prepare worksheet backgrounds. Requires pypdfium2 and Pillow.
Example: python render_paper.py "paper.pdf" bm3-2023
Use a new folder for each paper. The source PDF is left intact.
"""
import argparse
from pathlib import Path
import pypdfium2 as pdf

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("folder", type=Path)
    args = parser.parse_args()
    with pdf.PdfDocument(str(args.source)) as doc:
        args.folder.mkdir(parents=True, exist_ok=False)
        for number, page in enumerate(doc, 1):
            width, height = page.get_size()
            image = page.render(scale=1500 / width).to_pil()
            image.save(args.folder / f"{number}.webp", quality=90)
            print(f"Page {number}: coordinate grid 470 x {round(470 * height / width)}")

if __name__ == "__main__":
    main()

