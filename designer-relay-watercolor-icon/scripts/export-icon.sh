#!/usr/bin/env bash
set -euo pipefail

SUBJECT=""
SOURCE=""
ASSETS_DIR="./assets"
SLUG=""

while [[ $# -gt 0 ]]; do
  case "$1" in
    --subject) SUBJECT="${2:-}"; shift 2 ;;
    --source) SOURCE="${2:-}"; shift 2 ;;
    --assets-dir) ASSETS_DIR="${2:-}"; shift 2 ;;
    --slug) SLUG="${2:-}"; shift 2 ;;
    *) echo "Unknown argument: $1" >&2; exit 2 ;;
  esac
done

if [[ -z "$SUBJECT" || -z "$SOURCE" || ! -f "$SOURCE" ]]; then
  echo "Usage: export-icon.sh --subject SUBJECT --source PNG [--assets-dir DIR] [--slug SLUG]" >&2
  exit 2
fi

slugify() {
  printf '%s' "$1" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9]+/-/g; s/^-+//; s/-+$//; s/-+/-/g'
}

SUBJECT_SLUG="${SLUG:-$(slugify "$SUBJECT")}"
mkdir -p "$ASSETS_DIR"
DEST="$ASSETS_DIR/relay-watercolor-${SUBJECT_SLUG}-icon.png"

if [[ -e "$DEST" ]]; then
  INDEX=2
  while [[ -e "$ASSETS_DIR/relay-watercolor-${SUBJECT_SLUG}-icon-${INDEX}.png" ]]; do
    INDEX=$((INDEX + 1))
  done
  DEST="$ASSETS_DIR/relay-watercolor-${SUBJECT_SLUG}-icon-${INDEX}.png"
fi

cp "$SOURCE" "$DEST"

if ! command -v sips >/dev/null 2>&1; then
  echo "sips is required to resize and verify the PNG." >&2
  exit 1
fi

sips -z 1024 1024 "$DEST" >/dev/null
WIDTH="$(sips -g pixelWidth "$DEST" | awk '/pixelWidth/ {print $2}')"
HEIGHT="$(sips -g pixelHeight "$DEST" | awk '/pixelHeight/ {print $2}')"

if [[ "$WIDTH" != "1024" || "$HEIGHT" != "1024" ]]; then
  echo "Expected 1024x1024, got ${WIDTH}x${HEIGHT}: $DEST" >&2
  exit 1
fi

printf '%s\n' "$DEST"
