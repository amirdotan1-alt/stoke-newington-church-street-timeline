#!/usr/bin/env python3

from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Any, Dict, List


DEFAULT_CURRENT_YEAR = 2026


def compact_space(value: str) -> str:
    return " ".join(str(value or "").split())


def normalize_label(label: str) -> str:
    text = compact_space(label)
    text = text.replace(" ,", ",").replace(" .", ".").replace(" ;", ";").replace(" :", ":")
    text = text.replace(" & ", " & ")
    targeted_fixes = {
        "The V estry": "The Vestry",
        "Willow ,": "Willow,",
        "Eyes of Stokey ,": "Eyes of Stokey,",
    }
    for wrong, right in targeted_fixes.items():
        text = text.replace(wrong, right)
    if text.startswith("[") and text.endswith("]"):
        inner = compact_space(text[1:-1]).lower()
        if inner == "vacant":
            return "Vacant / not listed"
        if inner == "residential":
            return "Residential"
    return text


def load_extracted(path: Path) -> Dict[str, Any]:
    return json.loads(path.read_text(encoding="utf-8"))


def build_refinements(payload: Dict[str, Any], current_year: int) -> Dict[str, Any]:
    refinements: List[Dict[str, Any]] = []
    skipped: List[Dict[str, Any]] = []

    for address_payload in payload.get("addresses", []):
        address = str(address_payload.get("address", "")).strip()
        if not address or not address_payload.get("found"):
            continue

        exact_entries = []
        skipped_entries = []
        for entry in address_payload.get("entries", []):
            if entry.get("isExactForApp"):
                from_year = entry.get("fromYear")
                to_year = entry.get("toYear")
                if entry.get("timingType") == "exact-open-ended":
                    to_year = current_year
                exact_entries.append(
                    {
                        "from": from_year,
                        "to": to_year,
                        "label": normalize_label(entry.get("label", "")),
                        "sourcePeriodLabel": entry.get("periodLabel"),
                        "sourcePage": address_payload.get("pageNumber"),
                    }
                )
            else:
                skipped_entries.append(
                    {
                        "periodLabel": entry.get("periodLabel"),
                        "label": normalize_label(entry.get("label", "")),
                        "reason": "Broad period label retained as book reference only",
                    }
                )

        exact_entries = [entry for entry in exact_entries if entry.get("from") and entry.get("to")]
        exact_entries.sort(key=lambda entry: (int(entry["from"]), int(entry["to"])))

        if exact_entries:
            refinements.append(
                {
                    "number": address,
                    "patches": [
                        {
                            "replaceFrom": int(min(entry["from"] for entry in exact_entries)),
                            "replaceTo": int(max(entry["to"] for entry in exact_entries)),
                            "source": "book",
                            "sourcePage": address_payload.get("pageNumber"),
                            "segments": [
                                {
                                    "from": int(entry["from"]),
                                    "to": int(entry["to"]),
                                    "label": entry["label"],
                                }
                                for entry in exact_entries
                            ],
                        }
                    ],
                }
            )

        if skipped_entries:
            skipped.append(
                {
                    "number": address,
                    "pageNumber": address_payload.get("pageNumber"),
                    "entries": skipped_entries,
                }
            )

    return {
        "version": 1,
        "updated": payload.get("updated") or "",
        "currentYearAssumed": current_year,
        "notes": [
            "Draft refinements generated from the book extractor.",
            "Only exact years, exact year ranges, and exact open-ended years are included.",
            "Broad period labels such as 1890s or 1920s-1930s are excluded from app refinements by design.",
        ],
        "refinements": refinements,
        "skippedBroadEntries": skipped,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Build exact-timing draft timeline refinements from extracted book pages.")
    parser.add_argument("input", help="JSON file produced by extract-book-address-timelines.py")
    parser.add_argument("--out", required=True, help="Output JSON file for draft refinements")
    parser.add_argument("--current-year", type=int, default=DEFAULT_CURRENT_YEAR, help="Year to use for open-ended exact entries")
    args = parser.parse_args()

    payload = load_extracted(Path(args.input))
    drafts = build_refinements(payload, int(args.current_year))
    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(drafts, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote draft refinements to {out_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
