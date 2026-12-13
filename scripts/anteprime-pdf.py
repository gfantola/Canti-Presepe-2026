"""Generate mobile preview pages: python scripts/anteprime-pdf.py (from repo root)."""
from pathlib import Path
import fitz
from PIL import Image

for key, pdf in {
    "canti": "Canti_Presepe_2026_da_stampare.pdf",
    "copione": "Copione_Presepe_Vivente_2026.pdf",
}.items():
    dest = Path("pdf-pagine") / key
    dest.mkdir(parents=True, exist_ok=True)
    for old in dest.glob("*.webp"):
        old.unlink()
    with fitz.open(pdf) as doc:
        for index, page in enumerate(doc, 1):
            pix = page.get_pixmap(dpi=140, alpha=False)
            image = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
            image.save(dest / f"{index:02}.webp", quality=78, method=6)
