<div align="center">
  <img src="https://raw.githubusercontent.com/MKishoreDev/kisukisu/main/assets/logo.png" alt="Kisukisu logo" width="128"/>

# kisukisu · <span lang="ta">கிசுகிசு</span>
### *Your little secret.*

**A private, local-first presenter companion — read your script, hit your cues, and speak with confidence on Zoom, Meet and Teams.**

[![Release](https://img.shields.io/github/v/release/MKishoreDev/kisukisu?color=8055E8&label=release&style=flat-square)](https://github.com/MKishoreDev/kisukisu/releases)
[![CI & Build](https://img.shields.io/github/actions/workflow/status/MKishoreDev/kisukisu/build.yml?branch=main&label=CI&style=flat-square)](https://github.com/MKishoreDev/kisukisu/actions)
[![PyPI](https://img.shields.io/badge/pypi-v1.0.1-8055E8?style=flat-square&logo=pypi&logoColor=white)](https://pypi.org/project/kisukisu/)
[![Python 3.10+](https://img.shields.io/badge/python-3.10%2B-blue?style=flat-square)](https://www.python.org/)
[![License: MIT](https://img.shields.io/badge/license-MIT-purple?style=flat-square)](LICENSE)
[![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey?style=flat-square)](#cross-platform-status)
[![Local First](https://img.shields.io/badge/storage-100%25%20local-green?style=flat-square)](#privacy-architecture)
[![Stars](https://img.shields.io/github/stars/MKishoreDev/kisukisu?style=flat-square&color=8055E8)](https://github.com/MKishoreDev/kisukisu/stargazers)

[**Website (`kisukisu.pages.dev`)**](https://kisukisu.pages.dev/) · [**Download**](https://kisukisu.pages.dev/#download) · [**Web version**](https://kisukisu.pages.dev/app/) · [**The Story**](#the-story-behind-kisukisu) · [**Capabilities**](#core-capabilities) · [**FAQ**](#faq--troubleshooting)

<br/>

<a href="https://raw.githubusercontent.com/MKishoreDev/kisukisu/main/assets/kisukisu-launch.mp4">
  <img src="https://raw.githubusercontent.com/MKishoreDev/kisukisu/main/assets/launch-preview.gif" alt="Kisukisu launch film — click to watch the full video" width="800"/>
</a>
<br/>
<sub>▶ Click to watch the full launch film (46 s)</sub>

</div>

---

## Why Kisukisu? — The Original Story

Kisukisu began during live 90-minute student workshops on Google Meet. Running technical sessions meant juggling browser tabs, slides, terminals, and speaker notes propped on a phone underneath the monitor — losing eye contact with learners and constantly worrying that picking the wrong share option would expose private speaker scripts to everyone on the call.

Instead of signing up for bloated, subscription-locked teleprompter suites, I first built a tiny Python stealth script (`Ghost Teleprompter`) for a single workshop so the notes could hover calmly right below the webcam while staying out of the shared feed.

We named it **Kisukisu (<span lang="ta">கிசுகிசு</span>)** — the Tamil word for a *whisper* or a hushed, private conversation between friends — paired with the slogan **"Your little secret."** Because it sits quietly beside you while you speak, keeping your cues and pacing on track without ever stealing focus from your audience.

Built out of real workshop necessity. Open-sourced under the MIT license for anyone who teaches, speaks, interviews, or builds live.

---

## See it in action

<p align="center">
  <img src="https://raw.githubusercontent.com/MKishoreDev/kisukisu/main/assets/screenshots/reader.png" alt="The Kisukisu reader with focus mode, cue chips and reading line" width="860"/>
  <br/><sub><b>The reader</b> — focus mode keeps the paragraph you're on bright, cues are pulled out as chips.</sub>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/MKishoreDev/kisukisu/main/assets/screenshots/home.png" alt="The Kisukisu script library" width="860"/>
  <br/><sub><b>Your library</b> — search, tag filters, and a one-click "continue where you left off".</sub>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/MKishoreDev/kisukisu/main/assets/screenshots/reader-compact.png" alt="Compact strip mode" width="860"/>
  <br/><sub><b>Compact strip</b> — park it right under your webcam and keep eye contact.</sub>
</p>

<table>
  <tr>
    <td width="50%"><img src="https://raw.githubusercontent.com/MKishoreDev/kisukisu/main/assets/screenshots/appearance.png" alt="Appearance studio"/><br/><sub><b>Appearance studio</b> — live preview, custom colours, typography.</sub></td>
    <td width="50%"><img src="https://raw.githubusercontent.com/MKishoreDev/kisukisu/main/assets/screenshots/editor.png" alt="Script editor"/><br/><sub><b>Editor</b> — outline, insert helpers, word &amp; time stats.</sub></td>
  </tr>
</table>

---

## Table of Contents

[The Story](#why-kisukisu--the-original-story) · [Capabilities](#core-capabilities) · [Screen-Sharing Safety](#screen-sharing-safety) · [Themes](#themes) · [Shortcuts](#keyboard-controls) · [Quick Start](#quick-start) · [Script Format](#script-format) · [FAQ](#faq--troubleshooting) · [Architecture](#architecture) · [Privacy](#privacy-architecture)

---

## Core Capabilities

- **A reader that behaves like a real window:** Native title bar, minimise / maximise / resize, shows in the taskbar and Alt-Tab, and always opens fully on-screen (validated against your real monitors and DPI scaling).
- **Three modes:** Normal, **Compact** strip (park it under your webcam) and **Fullscreen** — switch with `M` / `F11`.
- **Smooth teleprompter scrolling:** Pixel-by-pixel auto-scroll with speed in words per minute (80–260, default 140) so it never runs ahead of you, optional *pause at each section* (ideal when a section is a slide), and *resume where you stopped*.
- **Focus mode & reading line:** The paragraph you're on stays bright; everything else fades back.
- **Cue chips:** `[CUE: Next slide]`, `[SWITCH SLIDE]`, `**ACTION:**` lines are pulled out and highlighted so you never miss a slide change.
- **Timer with a talk-length target:** Elapsed time, time left, and "on pace" / "running long" / "over by 2 min" while you speak.
- **Privacy curtain (`H`):** One key hides every word instantly — if someone walks up or you share the wrong window.
- **Clicker mode:** Presentation remotes (Page Up / Page Down) jump between sections.
- **Countdown & presets:** a 3-2-1 before the first scroll, and saved setups ("Workshop", "Interview", "Recording") you switch in one click.
- **Meeting guide:** Step-by-step for Google Meet, Zoom, Teams, WhatsApp, Google Slides and PowerPoint/Keynote, plus a live "your notes are hidden" status.
- **Fully customisable:** Fonts, size, weight, line & paragraph spacing, margins, alignment, opacity, 6 themes + your own colours (export/import to share), and **every shortcut is rebindable**.
- **Import anything:** `.md`, `.txt`, `.docx` and `.pdf` (PDF needs `pypdf`, included in requirements).
- **Safe by design:** Autosave, atomic writes, *Recently deleted* (30 days), backup & restore.
- **Screen-capture exclusion (Windows 10 2004+/11):** Optional, on by default — see below.
- **Local-first:** Zero cloud, zero telemetry, zero accounts. Everything lives in `~/.kisukisu/`.
- **Full Unicode:** Tamil (கிசுகிசு), Indic scripts and emoji alongside English.

---

## Screen-Sharing Safety

No software should promise 100% invisibility across every operating system driver or capture pipeline. Kisukisu documents the exact behavior clearly:

| Method | Mechanism | Audience Visibility | Recommended Use |
|:---|:---|:---:|:---|
| **Share Entire Desktop (Windows 10 2004+ / 11)** | Windows DWM `WDA_EXCLUDEFROMCAPTURE` | **Reader hidden at compositor** | Live full-screen IDE, browser & terminal demos |
| **Share Window / Browser Tab (All OSes)** | Share only your slides/editor window | **Zero visibility** | Best universal method on macOS, Linux, Meet, Zoom & Teams |
| **Dual Display** | Keep Kisukisu on display 1, share display 2 | **Zero visibility** | Conferences, long workshops & multi-screen setups |

> **Note:** On **Windows 10 (build 19041+) and Windows 11**, *Hide from screen sharing* is enabled by default on the Kisukisu reader window — meaning **even if you share "Your entire screen"**, the reader is skipped by Windows capture. On **macOS and Linux**, the OS does not allow apps to exclude themselves from full-screen capture, so share a single window/tab or place Kisukisu on a second monitor. Always run a quick 10-second test meeting first.

---

## Themes

Crafted with a unified violet (`#8055E8`) design system. Configurable via settings or CLI:

<p align="center"><img src="https://raw.githubusercontent.com/MKishoreDev/kisukisu/main/assets/screenshots/themes.png" alt="All six Kisukisu themes" width="860"/></p>

| Palette | Type | Description |
|:---|:---:|:---|
| **Midnight** | Dark | Deep charcoal obsidian glass with violet accents (default) |
| **OLED Black** | Dark | Pure `#000000` for OLED panels and maximum contrast |
| **Paper White** | Light | High-readability daylight theme |
| **Warm Cream** | Light | Soft sepia palette designed for long speaking sessions |
| **Lavender** | Light | Soft violet light mode |
| **Terminal** | Dark | High-contrast phosphor green for terminal presentations |

---

## Keyboard Controls

Present without reaching for your mouse. **Every key below can be changed in Settings → Shortcuts.**

| Key | Action |
|:---|:---|
| `Space` | Play / pause auto-scroll (double-click the text works too) |
| `→` / `←`, `PageDown` / `PageUp` | Next / previous section (clicker mode — works with presentation remotes) |
| `↑` / `↓` | Scroll |
| `Home` / `End` | Back to start / jump to end |
| `]` / `[` | Faster / slower |
| `+` / `−` | Bigger / smaller text |
| `F` | Focus mode on/off |
| `T` | Keep above other windows |
| `M` | Compact mode |
| `F11` | Fullscreen |
| `S` | Section list |
| `R` | Reset timer |
| `H` | Privacy curtain (hide the text instantly) |
| `?` | Show every shortcut |
| `Esc` | Leave fullscreen / compact |
| `Ctrl + W` | Close the reader |

In the library: `Ctrl+N` new script · `Ctrl+O` import · `Ctrl+F` search · `Ctrl+,` settings · in the editor `Ctrl+S` save, `Ctrl+Enter` present.

---

## Quick Start

### 1. Download the app (recommended)

Download directly for your operating system from **[kisukisu.pages.dev/#download](https://kisukisu.pages.dev/#download)** or use the direct file links below:

| Computer | Direct Download | Notes |
|:---|:---|:---|
| Windows 10 / 11 (Installer) | [`Kisukisu-Windows-x64-Setup.exe`](https://github.com/MKishoreDev/kisukisu/releases/latest/download/Kisukisu-Windows-x64-Setup.exe) | Per-user installer, no admin rights needed |
| Windows 10 / 11 (Portable) | [`Kisukisu-Windows-x64-Portable.zip`](https://github.com/MKishoreDev/kisukisu/releases/latest/download/Kisukisu-Windows-x64-Portable.zip) | Unzip & run anywhere |
| Mac — Apple Silicon (M1–M4) | [`Kisukisu-macOS-arm64.dmg`](https://github.com/MKishoreDev/kisukisu/releases/latest/download/Kisukisu-macOS-arm64.dmg) | Drag to Applications |
| Mac — Intel | [`Kisukisu-macOS-x86_64.dmg`](https://github.com/MKishoreDev/kisukisu/releases/latest/download/Kisukisu-macOS-x86_64.dmg) | Drag to Applications |
| Linux (x86-64 AppImage) | [`Kisukisu-Linux-x86_64.AppImage`](https://github.com/MKishoreDev/kisukisu/releases/latest/download/Kisukisu-Linux-x86_64.AppImage) | `chmod +x` and run on any distro |

> Or open the zero-install **[Web Version](https://kisukisu.pages.dev/app/)** straight in Chrome, Edge, Firefox, or Safari.

> [!NOTE]
> Seeing *"Windows protected your PC"* or *"Apple could not verify…"* on first launch? That is the
> standard warning for apps from a publisher without a paid certificate — see
> **[docs/INSTALL.md](docs/INSTALL.md)** for the one-click way past it, and
> **[docs/CODE_SIGNING.md](docs/CODE_SIGNING.md)** for how releases get signed.

### 2. Install as Python Package (Cross-Platform)

Install directly via `pip` on Windows, macOS, or Linux:

```bash
pip install kisukisu

# Run via Python module (recommended):
python -m kisukisu

# Or direct command (if Python Scripts is in your PATH):
kisukisu
```

### 3. Run from Source

Requires Python 3.10+:

```bash
git clone https://github.com/MKishoreDev/kisukisu.git
cd kisukisu
pip install -r requirements.txt
python -m kisukisu
```

### CLI Arguments

```bash
# Import a file and open it in the reader
python -m kisukisu --file ./sample_scripts/tamil_demo.md

# Launch with a specific theme
python -m kisukisu --file ./sample_scripts/tamil_demo.md --theme oled

# Inspect version
python -m kisukisu --version
```

---

## Architecture

```
kisukisu/
├── assets/                    # Logo, dark emblem, banner, screenshots, launch video
├── kisukisu/                  # Python application package (pip installable)
│   ├── app.py                 # Entry point (CLI, onboarding, tray)
│   ├── assets/                # Embedded package icons
│   ├── core/                  # Pure logic — no Tk, fully unit-tested
│   │   ├── config.py          # Validated, atomic settings (~/.kisukisu/config.json)
│   │   ├── geometry.py        # Window clamping (monitors, DPI, off-screen recovery)
│   │   ├── shortcuts.py       # Rebindable shortcut definitions
│   │   ├── document_parser.py # Markdown/text/DOCX/PDF -> sections & cues
│   │   ├── monitor_manager.py # Display discovery (Win32 / xrandr / macOS)
│   │   └── script_manager.py  # Library, trash, backup, export
│   ├── ui/
│   │   ├── components.py      # Design system: buttons, sliders, switches, toasts, tooltips
│   │   ├── themes.py          # 6 presets + derived custom themes
│   │   ├── library_view.py    # Responsive main window shell
│   │   ├── reader_view.py     # The presenter reader + live settings panel
│   │   ├── welcome_screen.py  # First-launch onboarding
│   │   └── views/             # Home · Editor · Appearance · Settings · Guide/About/Trash
│   └── utils/                 # Platform integrations (Win32 helpers, tray, resource paths)
├── website/                   # Website: Next.js + Tailwind + Framer Motion landing page and the web version (/app/)
├── packaging/                 # PyInstaller spec, Windows installer, macOS .dmg and Linux AppImage scripts
├── docs/                      # Install help and code-signing guide
├── sample_scripts/            # Sample presentation scripts (Tamil demo)
├── tests/                     # Automated unit test suite (Windows, macOS, Linux)
├── .github/workflows/         # CI/CD: cross-platform testing & automated release pipeline
├── pyproject.toml             # PyPI package configuration
└── requirements.txt
```

---

## Cross-Platform Status

| Capability | Windows 10/11 | macOS | Linux |
|:---|:---:|:---:|:---:|
| Floating HUD & Auto-Scroll | Supported | Supported | Supported |
| Native Capture Exclusion | Supported (DWM) | Fallback to Window Share | Fallback to Window Share |
| Taskbar Suppression | Supported | Supported | Window Manager Dependent |
| System Tray Icon | Supported | Supported | Supported |
| Multi-Display Selection | Supported | Supported | Supported |
| Standalone App | Installer `.exe` + portable `.zip` | `.dmg` (Apple Silicon & Intel) | `.AppImage` + `.tar.gz` |

---

## Privacy Architecture

Kisukisu is built on local-first principles:
- **No telemetry:** No analytics, crash loggers, or tracking requests.
- **No network calls:** The application executes completely offline.
- **Local storage:** Scripts and configuration reside strictly in `~/.kisukisu/`.
- **No surveillance:** Kisukisu never accesses your camera, microphone, or external windows.

---

## Verification & Testing

The suite covers parsing, cue extraction, Tamil Unicode, config validation, window-geometry safety (off-screen / DPI / missing monitor), shortcuts, themes, cross-platform fallbacks, and the script library (trash, backup, restore). CI runs it across Windows, macOS, and Linux (under xvfb):

```bash
python -m unittest discover -s tests -p "test_*.py"
```

---

## Building the apps

Releases are built automatically by GitHub Actions for all three systems
(`.github/workflows/build.yml`): push a tag like `v1.1.0` and a release with every installer and a
`SHA256SUMS.txt` is published. To build on your own machine (each OS builds its own app):

```bash
pip install -r requirements.txt pyinstaller
python packaging/make_version_info.py          # Windows file properties
python -m PyInstaller packaging/kisukisu.spec --noconfirm --clean
```

| OS | Result | Wrap it with |
|:---|:---|:---|
| Windows | `dist/Kisukisu/Kisukisu.exe` | `iscc /DAppVersion=1.1.0 packaging\windows\kisukisu.iss` → installer |
| macOS | `dist/Kisukisu.app` | `bash packaging/macos/build_dmg.sh 1.1.0 arm64` → `.dmg` |
| Linux | `dist/Kisukisu/Kisukisu` | `bash packaging/linux/build_appimage.sh 1.1.0` → `.AppImage` |

The app is built as a folder (not `--onefile`): it starts in well under a second and is far less
likely to be flagged by antivirus software.

---

## Script Format

Plain text works, but a little structure makes the reader smarter. Sections, cues and spoken text are detected automatically:

```markdown
# 3-Minute Lightning Pitch
Tags: pitch, demo, startup

## Section 1 — The Spark
[CUE: Pause, smile, and make direct eye contact with the camera]
**SAY:**
Welcome everyone. Today I want to show you…

---

## Section 2 — Live demo
**ACTION:** Open the terminal and run the demo
**SAY:**
As you can see…
```

`[CUE: …]`, `[SWITCH SLIDE]` and `**ACTION:**` lines become highlighted chips. Try the sample in [`sample_scripts/`](sample_scripts/) — including a full Tamil example.

---

## Roadmap

- [x] macOS `.dmg` and Linux `AppImage` standalone packages
- [ ] Remote / second-device teleprompter control
- [ ] Speech-pace tracker (offline audio pitch & tempo)
- [ ] Additional import/export integrations

Have an idea? [Open a feature request](https://github.com/MKishoreDev/kisukisu/issues/new?template=feature_request.md).

---

## Contributing

Contributions of every size are welcome — bug reports, docs, translations, themes, code. Read [CONTRIBUTING.md](CONTRIBUTING.md), keep to the local-first principles, and run the tests before opening a PR. Be kind: see the [Code of Conduct](CODE_OF_CONDUCT.md). Found a security issue? See [SECURITY.md](SECURITY.md).

If Kisukisu helps you present with more confidence, a ⭐ helps others discover it.

---

## FAQ & Troubleshooting

- **Will my audience see Kisukisu if I share my entire screen?**
  On Windows 10 (version 2004+) and Windows 11, the reader uses `WDA_EXCLUDEFROMCAPTURE` so Windows excludes it even during full-screen capture. On macOS and Linux, share only your slides window/tab or place Kisukisu on a second monitor.
- **Why does Windows SmartScreen or macOS Gatekeeper show a warning?**
  Both systems warn when an app doesn't carry a paid publisher certificate yet. v1.1 builds avoid one-file self-extracting packers and UPX to minimize false flags, and every binary is built transparently by GitHub Actions with `SHA256SUMS.txt`. See [docs/INSTALL.md](docs/INSTALL.md).
- **Where are my scripts and settings saved?**
  Locally in `~/.kisukisu/` (`C:\Users\<you>\.kisukisu\` on Windows). Upgrading or uninstalling never deletes your scripts, and deleted items stay in *Recently deleted* for 30 days.
- **What is the difference between the Desktop app and `kisukisu.pages.dev/app/`?**
  The browser version runs instantly with zero install (including floating Picture-in-Picture in Chrome/Edge and Mirror mode). The Desktop app adds Windows capture exclusion, global always-on-top, multi-display targeting, Word/PDF imports, and named presets.

---

## License

Released under the [MIT License](LICENSE).  
Copyright (c) 2026 Kishore M.
