#!/usr/bin/env bash
# Wrap the PyInstaller folder build (dist/Kisukisu) into a single AppImage.
#   bash packaging/linux/build_appimage.sh 1.1.0
# Output: dist/Kisukisu-Linux-x86_64.AppImage  (fixed name so /releases/latest/download/ links never change)
set -euo pipefail
VERSION="${1:?version}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
ARCH="${ARCH:-x86_64}"
APPDIR="$ROOT/build/Kisukisu.AppDir"

rm -rf "$APPDIR"
mkdir -p "$APPDIR/usr/bin" "$APPDIR/usr/share/applications" "$APPDIR/usr/share/icons/hicolor/256x256/apps"
cp -a "$ROOT/dist/Kisukisu/." "$APPDIR/usr/bin/"
cp "$ROOT/packaging/kisukisu.png" "$APPDIR/usr/share/icons/hicolor/256x256/apps/kisukisu.png"
cp "$ROOT/packaging/kisukisu.png" "$APPDIR/kisukisu.png"
cp "$ROOT/packaging/linux/kisukisu.desktop" "$APPDIR/kisukisu.desktop"
cp "$ROOT/packaging/linux/kisukisu.desktop" "$APPDIR/usr/share/applications/kisukisu.desktop"

cat > "$APPDIR/AppRun" <<'EOF'
#!/bin/sh
HERE="$(dirname "$(readlink -f "$0")")"
exec "$HERE/usr/bin/Kisukisu" "$@"
EOF
chmod +x "$APPDIR/AppRun" "$APPDIR/usr/bin/Kisukisu"

TOOL="$ROOT/build/appimagetool-$ARCH.AppImage"
if [ ! -x "$TOOL" ]; then
  curl -fsSL -o "$TOOL" \
    "https://github.com/AppImage/appimagetool/releases/download/continuous/appimagetool-$ARCH.AppImage"
  chmod +x "$TOOL"
fi
OUT="$ROOT/dist/Kisukisu-Linux-$ARCH.AppImage"
# --appimage-extract-and-run: works on CI runners and machines without FUSE
ARCH="$ARCH" "$TOOL" --appimage-extract-and-run --no-appstream "$APPDIR" "$OUT"
chmod +x "$OUT"
echo "built $OUT"
