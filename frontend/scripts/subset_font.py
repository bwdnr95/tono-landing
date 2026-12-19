"""Rebuild the local variable font subset when Korean copy changes.
Requires fonttools[woff]. Run with python scripts/subset_font.py from frontend.
"""
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parents[1]
fonts = root / "public" / "fonts"
original = fonts / "pretendard-variable.woff2"
target = fonts / "tono-site.woff2"
text = {chr(i) for i in range(32, 127)}
for file in sorted((root / "src").rglob("*")):
    if file.suffix in {".tsx", ".ts", ".css", ".js", ".json"}:
        text.update(file.read_text(encoding="utf-8"))
text.update("₩◎▲▼•○㈜㎡™©→←…−×÷~’‘“”–—")

font = TTFont(original)
options = subset.Options()
options.name_IDs = ["*"]
options.name_languages = ["*"]
selection = subset.Subsetter(options=options)
selection.populate(text="".join(sorted(text)))
selection.subset(font)
# The original has a reserved font name. Preserve the copyright and licence
# records, and give this modified build its own family and PostScript names.
for table in font["name"].names:
    if table.nameID in {1, 3, 4, 6, 16, 18, 21, 25}:
        value = "TonoSite" if table.nameID in {6, 25} else "Tono Site"
        table.string = value.encode(table.getEncoding())
font.flavor = "woff2"
font.save(target)
print(original.stat().st_size, "->", target.stat().st_size, "bytes")
