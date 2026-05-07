#!/usr/bin/env python3

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any, Dict, List, Optional

from pypdf import PdfReader


DEFAULT_PDF = Path("Book/The History of Every Shop in Stoke Newington Church Street.pdf")
TITLE_RE_TEMPLATE = r"The History of\s+{address}\s+Stoke\s+Newington\s+Church\s+Street"
PERIOD_RE = re.compile(
    r"^(?:\d{4}(?:\s*-\s*\d{4}|\s*-\s*)?|\d{4}s(?:\s*-\s*\d{4}s|\s*-\s*\d{4}|\s*-\s*)?)$",
    re.IGNORECASE,
)
GLYPH_RE = re.compile(r"^[\W_]+$")
EXACT_SINGLE_YEAR_RE = re.compile(r"^(\d{4})$")
EXACT_YEAR_RANGE_RE = re.compile(r"^(\d{4})\s*-\s*(\d{4})$")
EXACT_OPEN_ENDED_RE = re.compile(r"^(\d{4})\s*-$")


def compact_space(value: str) -> str:
    return " ".join(str(value or "").split())


def normalize_pdf_text(value: str) -> str:
    return (
        str(value or "")
        .replace("ﬁ", "fi")
        .replace("ﬂ", "fl")
        .replace("’", "'")
        .replace("“", '"')
        .replace("”", '"')
        .replace("\xa0", " ")
    )


def load_lines(page_text: str) -> List[str]:
    raw_lines = [compact_space(normalize_pdf_text(line)) for line in str(page_text or "").splitlines()]
    return [line for line in raw_lines if line]


def find_page_for_address(reader: PdfReader, address: str) -> Optional[Dict[str, Any]]:
    pattern = re.compile(TITLE_RE_TEMPLATE.format(address=re.escape(str(address))), re.IGNORECASE)
    for page_index, page in enumerate(reader.pages):
      text = page.extract_text() or ""
      normalized = compact_space(normalize_pdf_text(text))
      if pattern.search(normalized):
          return {
              "page_number": page_index + 1,
              "text": text,
              "lines": load_lines(text)
          }
    return None


def find_title_start(lines: List[str], address: str) -> int:
    pattern = re.compile(TITLE_RE_TEMPLATE.format(address=re.escape(str(address))), re.IGNORECASE)
    for idx in range(max(0, len(lines) - 1)):
        pair = compact_space(f"{lines[idx]} {lines[idx + 1]}")
        if pattern.search(pair):
            return idx
    for idx, line in enumerate(lines):
        if "The History of" in line and str(address) in line:
            return idx
    raise ValueError(f"Could not locate title block for address {address}")


def split_page_content(lines: List[str], address: str) -> Dict[str, Any]:
    title_start = find_title_start(lines, address)
    title_end = title_start + 1 if title_start + 1 < len(lines) and "Newington Church Street" in lines[title_start + 1] else title_start

    body_start = 0
    while body_start < title_start:
        line = lines[body_start]
        if (
            line == "The History of Every Shop in Stoke Newington Church Street"
            or line == "StokeNewingtonHistory.com"
            or line.isdigit()
            or GLYPH_RE.match(line)
        ):
            body_start += 1
            continue
        break

    timeline_lines = lines[body_start:title_start]
    period_lines = [line for line in lines[title_end + 1 :] if PERIOD_RE.match(line)]

    def is_note_only(line: str) -> bool:
        if not re.fullmatch(r"\[[^\]]+\]", line):
            return False
        inner = compact_space(line.strip()[1:-1]).lower()
        if inner in {"vacant", "not listed or vacant", "residential"}:
            return False
        return True

    note_only_indices = [idx for idx, line in enumerate(timeline_lines) if is_note_only(line)]
    note_entries = [{"line_index": idx, "text": timeline_lines[idx]} for idx in note_only_indices]
    business_lines = [line for idx, line in enumerate(timeline_lines) if idx not in note_only_indices]

    entries = []
    for idx, (period, label) in enumerate(zip(period_lines, business_lines)):
        parsed_period = parse_period_label(period)
        entries.append(
            {
                "sequence": idx + 1,
                "periodLabel": period,
                "label": label,
                **parsed_period
            }
        )

    return {
        "rawLines": lines,
        "titleLines": lines[title_start : title_end + 1],
        "timelineLines": timeline_lines,
        "periodLines": period_lines,
        "businessLines": business_lines,
        "notes": note_entries,
        "entries": entries,
        "entryCount": len(entries),
        "periodCount": len(period_lines),
        "businessCount": len(business_lines),
        "hasCountMismatch": len(period_lines) != len(business_lines),
    }


def parse_period_label(period_label: str) -> Dict[str, Any]:
    label = compact_space(period_label)
    exact_single_match = EXACT_SINGLE_YEAR_RE.fullmatch(label)
    if exact_single_match:
        year = int(exact_single_match.group(1))
        return {
            "timingType": "exact-year",
            "isExactForApp": True,
            "fromYear": year,
            "toYear": year,
        }

    exact_range_match = EXACT_YEAR_RANGE_RE.fullmatch(label)
    if exact_range_match:
        start_year = int(exact_range_match.group(1))
        end_year = int(exact_range_match.group(2))
        return {
            "timingType": "exact-range",
            "isExactForApp": True,
            "fromYear": start_year,
            "toYear": end_year,
        }

    exact_open_match = EXACT_OPEN_ENDED_RE.fullmatch(label)
    if exact_open_match:
        start_year = int(exact_open_match.group(1))
        return {
            "timingType": "exact-open-ended",
            "isExactForApp": True,
            "fromYear": start_year,
            "toYear": None,
        }

    return {
        "timingType": "broad-period",
        "isExactForApp": False,
        "fromYear": None,
        "toYear": None,
    }


def extract_addresses(pdf_path: Path, addresses: List[str]) -> Dict[str, Any]:
    reader = PdfReader(str(pdf_path))
    result = {
        "pdf": str(pdf_path),
        "pageCount": len(reader.pages),
        "addresses": []
    }

    for address in addresses:
        page = find_page_for_address(reader, address)
        if not page:
            result["addresses"].append(
                {
                    "address": str(address),
                    "found": False,
                    "error": "Address page not found in PDF"
                }
            )
            continue

        parsed = split_page_content(page["lines"], str(address))
        result["addresses"].append(
            {
                "address": str(address),
                "found": True,
                "pageNumber": page["page_number"],
                "title": compact_space(" ".join(parsed["titleLines"])),
                "entries": parsed["entries"],
                "notes": parsed["notes"],
                "periodCount": parsed["periodCount"],
                "businessCount": parsed["businessCount"],
                "hasCountMismatch": parsed["hasCountMismatch"],
                "timelineLines": parsed["timelineLines"],
                "periodLines": parsed["periodLines"],
            }
        )

    return result


def main() -> int:
    parser = argparse.ArgumentParser(description="Extract address timelines from the Church Street book PDF.")
    parser.add_argument("addresses", nargs="+", help="Address numbers to extract, e.g. 136 150 181")
    parser.add_argument("--pdf", default=str(DEFAULT_PDF), help="Path to the source PDF")
    parser.add_argument("--out", help="Optional output JSON file")
    args = parser.parse_args()

    pdf_path = Path(args.pdf)
    if not pdf_path.exists():
        print(f"PDF not found: {pdf_path}", file=sys.stderr)
        return 1

    extracted = extract_addresses(pdf_path, [str(address) for address in args.addresses])
    rendered = json.dumps(extracted, indent=2, ensure_ascii=False)

    if args.out:
        out_path = Path(args.out)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(rendered + "\n", encoding="utf-8")
        print(f"Wrote extracted timelines to {out_path}")
    else:
        print(rendered)

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
