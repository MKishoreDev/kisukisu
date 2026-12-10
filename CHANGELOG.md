# Changelog

All notable changes to **Kisukisu (கிசுகிசு)** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2026-12-10

### Install on every system
- **Windows, macOS and Linux apps**: one-click installer and portable zip for Windows, `.dmg` for Apple Silicon and Intel Macs, `.AppImage` for Linux — all built automatically by CI from the public source, with `SHA256SUMS.txt`.
- **Fewer security warnings**: the app is no longer a self-extracting one-file exe (the main cause of antivirus false positives and the slow start); UPX is off, the Windows launcher is compiled from source, and the exe carries full version information and a manifest that never asks for administrator rights. The Windows installer is per-user (no UAC prompt).
- **Ready for code signing**: SignPath (free for open source) for Windows and Developer ID + notarisation for macOS switch on automatically when the secrets are added — see `docs/CODE_SIGNING.md`.
- **Releases only from version tags** (no more re-publishing v1.0.0 on every push).
- **Much smaller download**: the build no longer bundles the 20 MB launch video, GIF and screenshots.

### Faster & smoother
- Auto-scroll now moves **pixel by pixel** — it used to jump a whole line at a time.
- Starts in a fraction of a second (no unpacking to a temp folder on every launch).

### For live meetings and workshops
- **Speed in words per minute** (default 140): the text moves at a speaking pace whatever the font size or window width — scrolling too fast is the most common teleprompter complaint. The classic lines-per-second mode is one switch away.
- **Privacy curtain (`H`)** hides every word instantly; **`?`** shows every shortcut over the script.
- **Clicker mode**: presentation remotes (Page Up / Page Down) jump between sections.
- **Talk-length target**: the timer shows "on pace", "running long" or "over by 2 min", and turns amber / red.
- **Countdown** (3 or 5 s) before the first scroll, so you can look up at the camera.
- **Presets**: save the reader setup as "Workshop", "Interview", "Recording"… and switch in one click.
- **Switch script without leaving the reader** (section list → Switch to another script).
- **Meeting guide** replaces the screen-share guide: steps for Google Meet, Zoom, Teams, WhatsApp, Google Slides and PowerPoint/Keynote, with a live "your reader is hidden / share a window" status and a one-click fix.

### Fixed
- Next / previous section (arrow keys, clicker) jumped back to the start of the script instead of moving one section.
- Changing the theme while the reader was open closed the reader.
- Imported files now take their title from the document's `# Title` line, and that line and `Tags:` no longer appear in the text you read; Markdown bullets show as bullets.

### Interface
- Reader toolbar adapts to any window width and display scaling — controls fold away instead of being cut off (the speed and font controls were clipped before).
- Script cards are compact (they had a large empty area), and the search box shows its hint text.
- Minimum text size of 12 px across the interface; "~< 1 min" now reads "under 1 min".
- Square, sharp app icon on every OS (the old icon was stretched).

### Website
- New landing page and a lite **web version** (paste a script, present in the browser, float it above a meeting in Chrome/Edge, mirror mode), deployed to GitHub Pages by `pages.yml`.

## [1.0.1] - 2026-11-15

### Documentation & Packaging
- **PyPI Absolute URLs**: Updated image and media references in README to use absolute raw URLs so all screenshots and badges render on PyPI.
- **Package Asset Bundling**: Bundled package icons inside `kisukisu/assets/` for cross-platform pip installations.

## [1.0.0] - 2026-11-15 — Initial Release

### Features & Highlights
- **Obsidian Presenter HUD & Reader**: Floating teleprompter interface featuring glass-like aesthetics, rounded pill geometry, customizable opacity, and smooth continuous scrolling.
- **Windows Stealth Screen-Sharing Shield**: Integrated native `WDA_EXCLUDEFROMCAPTURE` to keep private speaker notes invisible during Google Meet, Zoom, and Teams screen sharing.
- **Cross-Platform Compatibility**: Fully functional across Windows, macOS, and Linux with native font fallbacks and platform-appropriate windowing behaviors.
- **Apple Dynamic Island Mini-Pill & Compact Mode**: Ultra-compact minimized capsule mode displaying current slide, time, and active cue.
- **Script Library Hub**: Central management window with instant search, creation, editing, outline navigation, and file import (`.md`, `.txt`, `.docx`, `.pdf`).
- **Universal Document Parser**: Automatically extracts headers, presenter cues (`[CUE: ...]`), live prompts, and spoken text (`SAY:`).
- **Multilingual & Tamil Unicode Support**: Native rendering of Tamil (`கிசுகிசு`), Hindi, Telugu, and international UTF-8 scripts.
- **Appearance Studio**: Real-time theme customization (Midnight Obsidian, OLED Black, Paper White, Warm Cream, Cyber Terminal), custom font families, font sizes, line spacing, and color palette import/export.
- **Local-First & Zero-Trust Privacy**: Zero network calls, zero telemetry, zero cloud tracking. All scripts and settings stay 100% on your local machine.
- **Automated Test Suite**: Comprehensive headless unit test coverage for config hardening, geometry validation, document parsing, shortcuts, and script management.
