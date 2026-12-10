# Installing Kisukisu

Kisukisu runs on **Windows 10/11, macOS 11+ (Apple Silicon and Intel) and Linux (x86-64)**, plus a zero-install **[Web version](https://kisukisu.pages.dev/app/)**.
There is one download per operating system — a Windows `.exe` cannot run on a Mac or on Linux,
and the same is true the other way round. Grab your build directly from
**[kisukisu.pages.dev/#download](https://kisukisu.pages.dev/#download)** or click your OS file below:

| Computer | File | Install |
|:---|:---|:---|
| Windows 10 / 11 | [`Kisukisu-Windows-x64-Setup.exe`](https://github.com/MKishoreDev/kisukisu/releases/latest/download/Kisukisu-Windows-x64-Setup.exe) | Run it. Installs for your user only, no administrator rights, adds a Start-menu entry and an uninstaller. |
| Windows (no install) | [`Kisukisu-Windows-x64-Portable.zip`](https://github.com/MKishoreDev/kisukisu/releases/latest/download/Kisukisu-Windows-x64-Portable.zip) | Unzip anywhere, run `Kisukisu.exe` inside the folder. |
| Mac, Apple Silicon | [`Kisukisu-macOS-arm64.dmg`](https://github.com/MKishoreDev/kisukisu/releases/latest/download/Kisukisu-macOS-arm64.dmg) | Open, drag **Kisukisu** to **Applications**. |
| Mac, Intel | [`Kisukisu-macOS-x86_64.dmg`](https://github.com/MKishoreDev/kisukisu/releases/latest/download/Kisukisu-macOS-x86_64.dmg) | Same. Not sure which Mac you have?  → About This Mac: "Chip: Apple M…" = Apple Silicon. |
| Linux | [`Kisukisu-Linux-x86_64.AppImage`](https://github.com/MKishoreDev/kisukisu/releases/latest/download/Kisukisu-Linux-x86_64.AppImage) | `chmod +x Kisukisu-*.AppImage && ./Kisukisu-*.AppImage` |
| Any OS with Python 3.10+ | `pip install kisukisu` | then `python -m kisukisu` |

Your scripts and settings live in `~/.kisukisu/` (Windows: `C:\Users\<you>\.kisukisu\`).
Installing, updating or uninstalling the app never touches them.

## "Windows protected your PC" / "Apple could not verify…" — why, and what to do

Every operating system warns about apps that are **not signed with a paid, verified publisher
certificate**. The warning is about the *publisher being unknown*, not about anything found in the
app. Kisukisu is open source, makes no network connections, and every release file is built by
GitHub Actions directly from the public source code — you can check the build log of each release.

Until the release is signed (see [CODE_SIGNING.md](CODE_SIGNING.md)) you will see one of these the
first time only:

**Windows SmartScreen** — "Windows protected your PC": click **More info → Run anyway**.
The warning disappears once a signed release has been downloaded enough times to build reputation.

**Windows Defender says it found a threat**: this is a false positive that sometimes happens with
Python apps. The 1.1 builds avoid the usual causes (no self-extracting one-file exe, no UPX
compression, a freshly compiled launcher, full version information). If it still happens, please
[report it to Microsoft](https://www.microsoft.com/wdsi/filesubmission) as "incorrectly detected"
and open an issue so we can follow up.

**macOS (Sequoia 15 and later)**: double-click the app once and press **Done** on the warning.
Then open **System Settings → Privacy & Security**, scroll down, click **Open Anyway**, confirm with
your password or Touch ID. You only do this once.
(On macOS 14 and earlier: right-click the app → **Open** → **Open**.)

**Linux**: AppImages just need to be executable (`chmod +x`). If it does not start on a very old
distribution, install `libfuse2` or run it with `--appimage-extract-and-run`.

## Verify your download (optional)

Each release has a `SHA256SUMS.txt`.

```bash
# macOS / Linux
shasum -a 256 Kisukisu-*      # compare with SHA256SUMS.txt
```
```powershell
# Windows PowerShell
Get-FileHash .\Kisukisu-*-Setup.exe -Algorithm SHA256
```
