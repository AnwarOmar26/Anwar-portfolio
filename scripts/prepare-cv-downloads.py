"""Create phone-redacted public copies; leave the original CV files untouched.

One-time asset preparation, not a dependency of the website or its build.
Requires PyMuPDF, installed locally under .tools during this session.
"""
from pathlib import Path
import re
import pymupdf

root = Path(__file__).resolve().parent.parent
sources = [
    ("Anwar Omar AI Eng. CV.pdf", "anwar-omar-ai.pdf"),
    ("Software Anwar Omar CV 25.pdf", "anwar-omar-software.pdf"),
]
pattern = re.compile(r"\+961(?:\s+\d+){3}")
for original, filename in sources:
    source = root / original
    destination = root / "public" / "cv" / filename
    document = pymupdf.open(source)
    original_text = "\n".join(page.get_text() for page in document)
    redactions = 0
    for page in document:
        matches = pattern.findall(page.get_text())
        for number in matches:
            for rect in page.search_for(number):
                page.add_redact_annot(rect, fill=(1, 1, 1))
                redactions += 1
        if matches:
            page.apply_redactions()
    if not redactions:
        raise RuntimeError(f"No phone field located in {original}; manual review needed")
    document.save(destination, garbage=4, deflate=True)
    document.close()
    with pymupdf.open(destination) as verified:
        extracted = "\n".join(page.get_text() for page in verified)
        assert not pattern.search(extracted), "Phone remains in downloadable copy"
        assert "anwaromar727@gmail.com" in extracted, "Email must remain intact"
        normalize = lambda value: re.sub(r"\s+", "", value)
        assert normalize(pattern.sub("", original_text)) == normalize(extracted), "Unexpected change to other CV text"
        assert len(verified) > 0
    print(f"Prepared {filename}: phone removed, email retained, original untouched")
