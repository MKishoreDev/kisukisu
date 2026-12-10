#!/usr/bin/env bash
# Sign (if a Developer ID is configured), notarise, and wrap dist/Kisukisu.app in a .dmg.
#   bash packaging/macos/build_dmg.sh 1.1.0 arm64
# Optional environment (GitHub secrets) for a warning-free app on every Mac:
#   KISU_CODESIGN_IDENTITY  "Developer ID Application: Your Name (TEAMID)"
#   APPLE_ID, APPLE_TEAM_ID, APPLE_APP_PASSWORD   (app-specific password for notarytool)
set -euo pipefail
VERSION="${1:?version}"; ARCH="${2:?arch}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
APP="$ROOT/dist/Kisukisu.app"
DMG="$ROOT/dist/Kisukisu-macOS-$ARCH.dmg"
ENT="$ROOT/packaging/macos/entitlements.plist"

if [ -n "${KISU_CODESIGN_IDENTITY:-}" ]; then
  echo "Signing with Developer ID"
  codesign --force --deep --timestamp --options runtime --entitlements "$ENT" \
           --sign "$KISU_CODESIGN_IDENTITY" "$APP"
else
  echo "No Developer ID configured: ad-hoc signing (required on Apple Silicon)"
  codesign --force --deep --sign - "$APP"
fi
codesign --verify --deep --strict "$APP"

STAGE="$ROOT/build/dmg"
rm -rf "$STAGE"; mkdir -p "$STAGE"
cp -R "$APP" "$STAGE/"
ln -s /Applications "$STAGE/Applications"
hdiutil create -volname "Kisukisu" -srcfolder "$STAGE" -ov -format UDZO "$DMG"

if [ -n "${KISU_CODESIGN_IDENTITY:-}" ] && [ -n "${APPLE_ID:-}" ]; then
  codesign --force --timestamp --sign "$KISU_CODESIGN_IDENTITY" "$DMG"
  xcrun notarytool submit "$DMG" --apple-id "$APPLE_ID" --team-id "$APPLE_TEAM_ID" \
        --password "$APPLE_APP_PASSWORD" --wait
  xcrun stapler staple "$DMG"
fi
echo "built $DMG"
