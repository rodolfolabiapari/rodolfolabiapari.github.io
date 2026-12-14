#!/usr/bin/env bash
# Build a static preview with @quartz-themes/core.
#
# Usage: scripts/preview-theme.sh "<Theme Name>" [slug] [mode] [output-dir]
# Example: scripts/preview-theme.sh "Tokyo Night Storm"
#
# The theme/mode are written into quartz.config.yaml for the build only and
# restored on exit. Builds are written under /tmp/opencode/blog-preview-v5.
set -euo pipefail

ROOT=$(cd "$(dirname "$0")/.." && pwd)
THEME=${1:?usage: preview-theme.sh "<Theme Name>" [slug] [mode] [output-dir]}
SLUG=${2:-$(printf '%s' "$THEME" | tr '[:upper:]' '[:lower:]' | tr ' ' '-')}
MODE=${3:-both}
OUT=${4:-/tmp/opencode/blog-preview-v5/$SLUG}
CONFIG="$ROOT/quartz.config.yaml"
BACKUP=$(mktemp)
cp "$CONFIG" "$BACKUP"

cleanup() {
  cp "$BACKUP" "$CONFIG"
  rm -f "$BACKUP"
}
trap cleanup EXIT

cd "$ROOT"

python3 - "$CONFIG" "$THEME" "$MODE" <<'PY'
import re
import sys

path, theme, mode = sys.argv[1:4]
lines = open(path).read().splitlines()
out = []
in_plugin = False
for line in lines:
    if re.match(r'\s*-\s*source:\s*"?@quartz-themes/core"?\s*$', line):
        in_plugin = True
    elif in_plugin and re.match(r'\s*-\s*source:', line):
        in_plugin = False
    if in_plugin:
        if re.match(r'\s+enabled:\s*', line):
            line = re.sub(r'enabled:.*', 'enabled: true', line)
        elif re.match(r'\s+theme:\s*', line):
            line = re.sub(r'theme:.*', f'theme: {theme}', line)
        elif re.match(r'\s+mode:\s*', line):
            line = re.sub(r'mode:.*', f'mode: {mode}', line)
    out.append(line)
open(path, "w").write("\n".join(out) + "\n")
PY

mkdir -p "$OUT"
npx quartz build -d content -o "$OUT"
echo "preview written to $OUT"
