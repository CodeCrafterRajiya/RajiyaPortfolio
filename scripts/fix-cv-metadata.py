"""Set the CV PDF title/author metadata to Rajiya Bano.

Word exports often keep the template author's name in the PDF metadata, which
shows up in the viewer title bar (for example "Microsoft Word - Arun Maurya").
This script rewrites both the Info dictionary and the XMP packet, then checks
that the visible pages were not changed.

Usage:
    python scripts/fix-cv-metadata.py [path-to-cv.pdf]

Requires pypdf:
    python -m pip install pypdf
"""

from pathlib import Path
import shutil
import sys

try:
    from pypdf import PdfReader, PdfWriter
except ImportError:
    raise SystemExit(
        "pypdf is required. Install it with: python -m pip install pypdf"
    )

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_PDF = ROOT / "public" / "Rajiya-Bano-Resume.pdf"
NEW_NAME = "Rajiya Bano"


def fix(path: Path) -> None:
    if not path.is_file():
        raise SystemExit(f"PDF not found: {path}")

    reader = PdfReader(path, strict=True)
    raw = path.read_bytes()
    metadata = reader.metadata or {}

    if (
        metadata.get("/Title") == NEW_NAME
        and metadata.get("/Author") == NEW_NAME
        and b"Arun" not in raw
    ):
        print(f"Metadata is already correct: {path}")
        return

    before_text = [page.extract_text() for page in reader.pages]

    writer = PdfWriter(clone_from=path)
    writer.add_metadata({"/Title": NEW_NAME, "/Author": NEW_NAME})

    metadata_ref = writer._root_object.get("/Metadata")
    if metadata_ref is not None:
        stream = metadata_ref.get_object()
        xmp = stream.get_data().decode("utf-8-sig")
        updated = xmp.replace("Microsoft Word - Arun Maurya", NEW_NAME)
        updated = updated.replace("Arun Maurya", NEW_NAME)
        if updated != xmp:
            stream.set_data(updated.encode("utf-8"))

    temp = path.with_suffix(".fixed.pdf")
    with open(temp, "wb") as handle:
        writer.write(handle)

    check = PdfReader(temp, strict=True)
    after_text = [page.extract_text() for page in check.pages]
    fixed_raw = temp.read_bytes()

    if before_text != after_text:
        temp.unlink(missing_ok=True)
        raise SystemExit("Page text changed; aborting")
    if len(check.pages) != len(reader.pages):
        temp.unlink(missing_ok=True)
        raise SystemExit("Page count changed; aborting")
    if b"Arun" in fixed_raw:
        temp.unlink(missing_ok=True)
        raise SystemExit("Old name still present; aborting")

    shutil.move(temp, path)
    print(f"Fixed metadata in {path}")
    print(f"  Title:  {check.metadata.get('/Title')}")
    print(f"  Author: {check.metadata.get('/Author')}")
    print(f"  Pages:  {len(check.pages)}")


if __name__ == "__main__":
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_PDF
    fix(target.resolve())
