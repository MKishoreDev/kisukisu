"""Write packaging/build/version_info.txt (Windows file properties: company, product, version).

Executables with complete, honest version information are treated as less
suspicious by Windows SmartScreen and antivirus engines than blank ones.
"""
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

with open(os.path.join(ROOT, "kisukisu", "__init__.py"), encoding="utf-8") as fh:
    version = re.search(r'__version__\s*=\s*"([^"]+)"', fh.read()).group(1)
nums = [int(x) for x in re.findall(r"\d+", version)[:3]] + [0, 0, 0]
v4 = tuple(nums[:3] + [0])

TEMPLATE = f"""# UTF-8
VSVersionInfo(
  ffi=FixedFileInfo(filevers={v4}, prodvers={v4}, mask=0x3f, flags=0x0, OS=0x40004,
                    fileType=0x1, subtype=0x0, date=(0, 0)),
  kids=[
    StringFileInfo([StringTable('040904B0', [
      StringStruct('CompanyName', 'Kishore M'),
      StringStruct('FileDescription', 'Kisukisu - private presenter companion'),
      StringStruct('FileVersion', '{version}'),
      StringStruct('InternalName', 'Kisukisu'),
      StringStruct('LegalCopyright', 'Copyright (c) 2026 Kishore M. MIT licence.'),
      StringStruct('OriginalFilename', 'Kisukisu.exe'),
      StringStruct('ProductName', 'Kisukisu'),
      StringStruct('ProductVersion', '{version}'),
      StringStruct('Comments', 'Open source: https://github.com/MKishoreDev/kisukisu')])]),
    VarFileInfo([VarStruct('Translation', [1033, 1200])])
  ]
)
"""

os.makedirs(os.path.join(HERE, "build"), exist_ok=True)
out = os.path.join(HERE, "build", "version_info.txt")
with open(out, "w", encoding="utf-8") as fh:
    fh.write(TEMPLATE)
print(f"wrote {out} for v{version}")
