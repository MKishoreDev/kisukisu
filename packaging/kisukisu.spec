# -*- mode: python ; coding: utf-8 -*-
"""
One PyInstaller spec for every OS.

    python -m PyInstaller packaging/kisukisu.spec --noconfirm --clean

Produces (in dist/):
  * Windows -> dist/Kisukisu/Kisukisu.exe   (folder build, wrapped by the Inno Setup installer)
  * macOS   -> dist/Kisukisu.app            (wrapped in a .dmg)
  * Linux   -> dist/Kisukisu/Kisukisu       (wrapped in an AppImage)

Why a *folder* build and not --onefile:
  --onefile unpacks the whole app into %TEMP% on every launch. That is slow
  (2-6 s before the window appears) and it is the exact behaviour antivirus
  heuristics associate with droppers, so one-file PyInstaller apps are
  regularly quarantined by Windows Defender. A folder build installed by a
  normal installer starts in well under a second and is far less likely to be
  flagged. UPX is off for the same reason.
"""
import os
import re
import sys

ROOT = os.path.abspath(os.path.join(SPECPATH, ".."))
PKG = os.path.join(ROOT, "kisukisu")

with open(os.path.join(PKG, "__init__.py"), encoding="utf-8") as fh:
    VERSION = re.search(r'__version__\s*=\s*"([^"]+)"', fh.read()).group(1)

IS_WIN = sys.platform == "win32"
IS_MAC = sys.platform == "darwin"

from PyInstaller.utils.hooks import collect_data_files

datas = [(os.path.join(PKG, "assets"), "assets")]          # only the small icons the app uses
datas += collect_data_files("customtkinter")              # themes / fonts, no source duplication

hiddenimports = ["PIL._tkinter_finder", "pystray._win32" if IS_WIN else
                 ("pystray._darwin" if IS_MAC else "pystray._xorg")]

# Big modules the app never imports — smaller download, faster start.
excludes = ["unittest", "pydoc_data", "test", "tkinter.test", "lib2to3", "distutils",
            "setuptools", "pip", "numpy", "IPython", "matplotlib", "pytest"]

icon = os.path.join(PKG, "assets", "logo.ico") if IS_WIN else (
    os.path.join(SPECPATH, "logo.icns") if IS_MAC else None)

a = Analysis(
    [os.path.join(ROOT, "run_kisukisu.py")],
    pathex=[ROOT],
    binaries=[],
    datas=datas,
    hiddenimports=hiddenimports,
    excludes=excludes,
    noarchive=False,
    optimize=1,
)
pyz = PYZ(a.pure)

win_extra = {}
if IS_WIN:
    win_extra = dict(
        version=os.path.join(SPECPATH, "build", "version_info.txt"),
        manifest=os.path.join(SPECPATH, "windows", "kisukisu.manifest"),
        uac_admin=False,
    )

exe = EXE(
    pyz,
    a.scripts,
    [],
    exclude_binaries=True,
    name="Kisukisu",
    debug=False,
    strip=False,
    upx=False,
    console=False,
    disable_windowed_traceback=False,
    argv_emulation=False,
    target_arch=os.environ.get("KISU_TARGET_ARCH") or None,
    codesign_identity=os.environ.get("KISU_CODESIGN_IDENTITY") or None,
    entitlements_file=os.path.join(SPECPATH, "macos", "entitlements.plist") if IS_MAC else None,
    icon=icon,
    **win_extra,
)

coll = COLLECT(exe, a.binaries, a.datas, strip=False, upx=False, name="Kisukisu")

if IS_MAC:
    app = BUNDLE(
        coll,
        name="Kisukisu.app",
        icon=icon,
        bundle_identifier="dev.mkishore.kisukisu",
        version=VERSION,
        info_plist={
            "CFBundleName": "Kisukisu",
            "CFBundleDisplayName": "Kisukisu",
            "CFBundleShortVersionString": VERSION,
            "CFBundleVersion": VERSION,
            "LSMinimumSystemVersion": "11.0",
            "NSHighResolutionCapable": True,
            "NSRequiresAquaSystemAppearance": False,      # follow light / dark mode
            "LSApplicationCategoryType": "public.app-category.productivity",
            "NSHumanReadableCopyright": "© 2026 Kishore M · MIT",
        },
    )
