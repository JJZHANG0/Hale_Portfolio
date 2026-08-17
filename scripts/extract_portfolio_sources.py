from __future__ import annotations

import json
import shutil
import zipfile
from pathlib import Path

from docx import Document
from PIL import Image


SOURCES = {
    "f1": Path("/Users/jjzhang/Downloads/F1极限之外_AI主题广告策划方案.docx"),
    "nike": Path("/Users/jjzhang/Downloads/Nike_Mercurial_Vapor17_先一步_主题广告策划方案.docx"),
    "dimoo": Path("/Users/jjzhang/Downloads/DIMOO把夜晚折起来_30秒创意广告策划案与详细脚本.docx"),
}


def main() -> None:
    root = Path(__file__).resolve().parents[1]
    content_dir = root / "source-content"
    images_root = root / "public" / "images"
    content_dir.mkdir(parents=True, exist_ok=True)
    report: dict[str, object] = {}

    for slug, source in SOURCES.items():
        doc = Document(source)
        paragraphs = [p.text.strip() for p in doc.paragraphs if p.text.strip()]
        tables = []
        for table in doc.tables:
            tables.append([[cell.text.strip() for cell in row.cells] for row in table.rows])

        payload = {"source": str(source), "paragraphs": paragraphs, "tables": tables}
        (content_dir / f"{slug}.json").write_text(
            json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8"
        )

        image_dir = images_root / slug
        image_dir.mkdir(parents=True, exist_ok=True)
        image_records = []
        with zipfile.ZipFile(source) as archive:
            media = sorted(
                p for p in archive.namelist() if p.startswith("word/media/") and not p.endswith("/")
            )
            for index, member in enumerate(media, start=1):
                ext = Path(member).suffix.lower() or ".bin"
                target = image_dir / f"source-{index:02d}{ext}"
                with archive.open(member) as src, target.open("wb") as dst:
                    shutil.copyfileobj(src, dst)
                record = {"file": str(target.relative_to(root)), "bytes": target.stat().st_size}
                try:
                    with Image.open(target) as im:
                        record.update({"width": im.width, "height": im.height, "format": im.format})
                except Exception:
                    record.update({"width": None, "height": None, "format": None})
                image_records.append(record)

        report[slug] = {
            "paragraph_count": len(paragraphs),
            "table_count": len(tables),
            "images": image_records,
        }

    (content_dir / "inventory.json").write_text(
        json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
