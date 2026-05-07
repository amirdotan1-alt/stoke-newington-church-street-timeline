#!/bin/zsh
set -euo pipefail

ROOT_DIR="${1:-visual-survey}"
FULL_DIR="${ROOT_DIR}/full"
MAX_SIZE="${2:-1600}"
JPEG_QUALITY="${3:-70}"

if ! command -v sips >/dev/null 2>&1; then
  echo "Error: sips is required on macOS to generate optimized survey images." >&2
  exit 1
fi

if [[ ! -d "${ROOT_DIR}" ]]; then
  echo "Error: source directory '${ROOT_DIR}' does not exist." >&2
  exit 1
fi

mkdir -p "${FULL_DIR}"

find "${ROOT_DIR}" -type f \( -iname "*.jpg" -o -iname "*.jpeg" -o -iname "*.png" \) | while read -r src; do
  rel="${src#${ROOT_DIR}/}"
  if [[ "${rel}" == thumbs/* || "${rel}" == full/* ]]; then
    continue
  fi

  year_dir="${rel:h}"
  file_name="${rel:t}"
  out_dir="${FULL_DIR}/${year_dir}"
  out_path="${out_dir}/${file_name:r}.jpg"

  mkdir -p "${out_dir}"
  sips \
    -Z "${MAX_SIZE}" \
    --setProperty format jpeg \
    --setProperty formatOptions "${JPEG_QUALITY}" \
    "${src}" \
    --out "${out_path}" >/dev/null
  echo "Generated ${out_path}"
done
