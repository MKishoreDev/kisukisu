# -*- coding: utf-8 -*-
"""
Kisukisu — meeting helpers (pure logic, no Tk).

* APP_GUIDES: exact steps for sharing *only* your slides in the apps people
  actually present from, so the reader is never part of what the audience sees.
* talk_pace(): compares how far through the script you are with how much of
  your target time has passed ("on pace", "running long", "over time").
* privacy_status(): what protects the reader on this computer right now.
"""

import sys

APP_GUIDES = {
    "Google Meet": [
        "Click Present now (the screen icon) in the bottom bar.",
        "Choose “A tab” to share Google Slides / a browser tab, or “A window” for PowerPoint or Keynote.",
        "On Windows 10 (2004+) & 11, Kisukisu's reader stays hidden even if you share “Your entire screen” — on macOS and Linux, share only a tab/window or keep the reader on another display.",
        "Before people join: open meet.google.com/new on your own, share, and check the preview.",
    ],
    "Zoom": [
        "Click Share (green button) → Basic.",
        "Pick the slides window itself (recommended on all OSes). With PowerPoint Presenter View open, Zoom lists the slideshow and presenter view as separate windows: share the slideshow one.",
        "On Windows 10/11, the Kisukisu reader is also excluded if you share the full screen; on macOS and Linux, avoid “Screen” unless the reader is on a second monitor.",
        "Test first: zoom.us/test starts a meeting with only you in it.",
    ],
    "Microsoft Teams": [
        "Click Share (or Ctrl + Shift + E) during the meeting.",
        "Under Window, pick the slides window; or choose “PowerPoint Live” to present a file — "
        "Teams then shows your own notes privately, and Kisukisu stays as your script.",
        "On Windows 10/11, Kisukisu's reader is hidden from full-screen shares too; on macOS and Linux, avoid sharing “Screen” unless Kisukisu is on another monitor.",
        "Test first: Calendar → Meet now, start it alone and share.",
    ],
    "WhatsApp": [
        "In a video call, tap or click Share screen.",
        "Desktop app: pick your slides window (on Windows 10/11 the Kisukisu reader is also hidden during full-screen share). Phone: Android and iPhone share the "
        "whole phone screen, so keep Kisukisu on your computer, not on the phone you share from.",
        "WhatsApp calls show the shared screen full-size — close anything private first.",
    ],
    "Webex": [
        "Click Share in the meeting controls bar.",
        "Pick the specific slides or IDE application window rather than your whole screen.",
        "On Windows 10/11, Kisukisu's reader stays hidden from desktop capture too; keep the reader pinned (T) beside the Webex preview strip.",
    ],
    "OBS Studio": [
        "Add a Window Capture or Browser Source pointing specifically to your slides, IDE, or terminal — not the Kisukisu reader.",
        "On Windows 10 (2004+) & 11, Display Capture automatically skips Kisukisu's reader as long as Windows Graphics Capture respects display affinity.",
        "Always check the OBS Preview canvas before clicking Start Recording or Start Streaming.",
    ],
    "Discord": [
        "Click Share Your Screen inside your voice channel or Stage.",
        "Choose the Applications tab and pick your browser, editor, or slide window instead of the Screens tab.",
        "On Windows 10/11 Kisukisu's reader stays hidden even if you share a full screen; on Mac/Linux stick to Applications.",
    ],
    "Google Slides": [
        "Start with Slideshow ▾ → Presenter view: slides go full-screen in one window, "
        "speaker notes open in a separate small window that you do not share.",
        "In Meet/Zoom/Teams share only the slideshow tab or window.",
        "Put Kisukisu beside the camera (compact mode, M) for your full script and cues.",
        "Press Page Down on a clicker to move both: turn on Clicker mode in Kisukisu so the same "
        "keys jump sections — click into the window you want to drive.",
    ],
    "PowerPoint & Keynote": [
        "PowerPoint: Slide Show → Set Up Slide Show → “Browsed by an individual (window)” plays the "
        "show in a normal window you can share on its own. Keynote: Play → Play Slideshow in Window.",
        "Share that window only. Presenter View on a single screen is also safe to use if you "
        "share the slideshow window, not the screen.",
        "Use Kisukisu for the long-form script; PowerPoint notes stay short cues.",
    ],
}


def talk_pace(elapsed_s: float, target_min: float, progress: float):
    """
    Return (label, level) for the header, or (None, None) when no target is set.
    level is one of "ok", "warn", "over".
    progress is 0..1 through the script (by words).
    """
    if not target_min or target_min <= 0 or elapsed_s <= 0:
        return None, None
    target_s = target_min * 60.0
    if elapsed_s > target_s:
        over = int((elapsed_s - target_s) // 60)
        return (f"over by {over} min" if over >= 1 else "over time"), "over"
    expected = elapsed_s / target_s
    progress = max(0.0, min(1.0, progress))
    if progress + 0.10 < expected:
        return "running long", "warn"
    if progress > expected + 0.25 and elapsed_s > 30:
        return "ahead — slow down", "warn"
    return "on pace", "ok"


def capture_exclusion_supported() -> bool:
    """Windows 10 version 2004 (build 19041) or later can hide a window from capture."""
    if not sys.platform.startswith("win"):
        return False
    try:
        return sys.getwindowsversion().build >= 19041
    except Exception:
        return False


def privacy_status(capture_setting_on: bool):
    """(headline, detail, level) describing what protects the reader on this computer."""
    if capture_exclusion_supported():
        if capture_setting_on:
            return ("Your reader is hidden from screen sharing",
                    "Windows leaves the Kisukisu reader out of every capture — even if you share "
                    "your entire screen in Meet, Zoom, Teams or WhatsApp. Still do a quick test share.",
                    "ok")
        return ("Hiding from screen sharing is OFF",
                "Turn it on in Settings → Window, or share a single window / tab only.", "warn")
    os_name = "macOS" if sys.platform == "darwin" else "Linux" if sys.platform.startswith("linux") else "this system"
    return (f"Share a window or tab — not the whole screen",
            f"{os_name} does not let apps hide themselves from capture. Share only your slides "
            f"window or browser tab (steps below), or keep the reader on a second display.",
            "info")
