#!/usr/bin/env python3
"""Verify the generated CV PDFs and write a compact QA report."""

from __future__ import annotations

import hashlib
import json
from pathlib import Path

import pdfplumber
from pypdf import PdfReader


ROOT = Path(__file__).resolve().parents[1]
CV_DIR = ROOT / "public" / "cv"
REPORT_DIR = ROOT / "output" / "pdf"

EXPECTED_TEXT = {
    "en": (
        "Applied AI & Operations Product Builder",
        "AI Content Generator",
        "Manufacturing Resource Audit (EcoLedger)",
        "Tutor Operations Product",
        "Gesture-driven 3D Experience",
        "Toyota Motor Vietnam",
        "LIAM Education system",
        "LIAM English (LIAM Education system)",
        "TIF Institute",
        "Hanoi University of Science and Technology (HUST)",
    ),
    "vi": (
        "Applied AI & Operations Product Builder",
        "GIỚI THIỆU",
        "Kiểm kê nguồn lực sản xuất (EcoLedger)",
        "Sản phẩm vận hành gia sư",
        "Trải nghiệm 3D điều khiển bằng cử chỉ",
        "Thực tập sinh",
        "Chuyên viên Vận hành",
        "Chuyên viên Sản xuất",
        "Quản lý Nhân sự",
        "Công nghệ Kỹ thuật Môi trường, 2021 - 2025",
    ),
}

EXPECTED_LINKS = {
    "mailto:minhlong.work@gmail.com",
    "https://minhlong-ai-operations-portfolio.vercel.app",
    "https://www.linkedin.com/in/le-minh-long-920849235/",
    "https://github.com/minhlongwork-ai",
    "https://ai-content-generator-puce.vercel.app/",
    "https://github.com/minhlongwork-ai/ai-content-generator",
    "https://ecoledger-kpi-monthly.vercel.app/",
    "https://student-helper-ochre.vercel.app/demo",
    "https://gesture-driven-3d-experience.vercel.app/",
    "https://github.com/minhlongwork-ai/gesture-driven-3d-experience",
}


def annotation_links(reader: PdfReader) -> list[str]:
    links: list[str] = []
    for annotation_ref in reader.pages[0].get("/Annots", []):
        annotation = annotation_ref.get_object()
        action = annotation.get("/A")
        if action and action.get("/URI"):
            links.append(str(action["/URI"]))
    return links


def verify(locale: str) -> dict[str, object]:
    path = CV_DIR / f"le-minh-long-cv-{locale}.pdf"
    if not path.exists():
        raise AssertionError(f"Missing PDF: {path}")

    reader = PdfReader(str(path))
    if len(reader.pages) != 1:
        raise AssertionError(f"{path.name}: expected one page, got {len(reader.pages)}")

    text = reader.pages[0].extract_text() or ""
    missing_text = [item for item in EXPECTED_TEXT[locale] if item not in text]
    if missing_text:
        raise AssertionError(f"{path.name}: missing extractable text: {missing_text}")

    links = annotation_links(reader)
    missing_links = sorted(EXPECTED_LINKS.difference(links))
    if missing_links:
        raise AssertionError(f"{path.name}: missing clickable links: {missing_links}")

    with pdfplumber.open(path) as pdf:
        page = pdf.pages[0]
        out_of_bounds = [
            char
            for char in page.chars
            if char["x0"] < 0
            or char["x1"] > page.width
            or char["top"] < 0
            or char["bottom"] > page.height
        ]
        if out_of_bounds:
            raise AssertionError(f"{path.name}: {len(out_of_bounds)} characters outside page bounds")

    return {
        "file": str(path.relative_to(ROOT)),
        "sha256": hashlib.sha256(path.read_bytes()).hexdigest(),
        "bytes": path.stat().st_size,
        "pages": len(reader.pages),
        "extractable_characters": len(text),
        "clickable_links": len(links),
        "missing_expected_text": missing_text,
        "missing_expected_links": missing_links,
        "out_of_bounds_characters": 0,
    }


def main() -> None:
    report = {locale: verify(locale) for locale in ("en", "vi")}
    REPORT_DIR.mkdir(parents=True, exist_ok=True)
    report_path = REPORT_DIR / "cv-qa.json"
    report_path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
