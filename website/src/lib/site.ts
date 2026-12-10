export const REPO = "MKishoreDev/kisukisu";
export const GITHUB = `https://github.com/${REPO}`;
export const SITE_URL = "https://kisukisu.pages.dev";
export const VERSION = "1.1.0";
export const SLOGAN = "Your little secret.";
export const TAMIL_NAME = "கிசுகிசு";
const REL = `${GITHUB}/releases/latest/download/`;
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (p: string) => `${BASE}${p}`;

export type OS = "windows" | "mac" | "linux";
export type DownloadFile = {
  label: string;
  ext: string;
  fileName: string;
  fallbackAssets: string[];
  href: string;
};

export const DOWNLOADS: Record<OS, { name: string; note: string; tip: string; files: DownloadFile[] }> = {
  windows: {
    name: "Windows",
    note: "Windows 10 and 11, 64-bit. Installs for you only — no administrator rights.",
    tip: "First launch warning? Click More info → Run anyway.",
    files: [
      {
        label: "Installer",
        ext: ".exe",
        fileName: "Kisukisu-Windows-x64-Setup.exe",
        fallbackAssets: ["Kisukisu.exe", "Kisukisu-Windows-x64.zip"],
        href: REL + "Kisukisu-Windows-x64-Setup.exe",
      },
      {
        label: "Portable",
        ext: ".zip",
        fileName: "Kisukisu-Windows-x64-Portable.zip",
        fallbackAssets: ["Kisukisu-Windows-x64.zip"],
        href: REL + "Kisukisu-Windows-x64-Portable.zip",
      },
    ],
  },
  mac: {
    name: "macOS",
    note: "macOS 11 or later. Drag Kisukisu into Applications.",
    tip: "First launch warning? System Settings → Privacy & Security → Open Anyway.",
    files: [
      {
        label: "Apple silicon (M1 and later)",
        ext: ".dmg",
        fileName: "Kisukisu-macOS-arm64.dmg",
        fallbackAssets: [],
        href: REL + "Kisukisu-macOS-arm64.dmg",
      },
      {
        label: "Intel Mac",
        ext: ".dmg",
        fileName: "Kisukisu-macOS-x86_64.dmg",
        fallbackAssets: [],
        href: REL + "Kisukisu-macOS-x86_64.dmg",
      },
    ],
  },
  linux: {
    name: "Linux",
    note: "Ubuntu, Fedora, Debian, Arch, Mint and other 64-bit distributions.",
    tip: "Make executable first: chmod +x Kisukisu-*.AppImage && ./Kisukisu-*.AppImage",
    files: [
      {
        label: "AppImage",
        ext: ".AppImage",
        fileName: "Kisukisu-Linux-x86_64.AppImage",
        fallbackAssets: [],
        href: REL + "Kisukisu-Linux-x86_64.AppImage",
      },
      {
        label: "Folder build",
        ext: ".tar.gz",
        fileName: "Kisukisu-Linux-x86_64.tar.gz",
        fallbackAssets: [],
        href: REL + "Kisukisu-Linux-x86_64.tar.gz",
      },
    ],
  },
};

export const APPS = ["Google Meet", "Zoom", "Microsoft Teams", "WhatsApp", "Google Slides", "PowerPoint", "Keynote", "Webex", "OBS Studio", "Discord"];

export type Guide = {
  app: string;
  badge: string;
  winSafe: boolean;
  steps: string[];
  tip: string;
  testUrl?: { label: string; href: string };
};

export const GUIDES: Guide[] = [
  {
    app: "Google Meet",
    badge: "Win 10/11 full-screen safe · Mac/Linux tab share",
    winSafe: true,
    steps: [
      "Click Present now (the screen icon) in the bottom bar.",
      "Choose “A tab” for Google Slides or any browser tab, or “A window” for PowerPoint or Keynote.",
      "On Windows 10 (2004+) and 11, Kisukisu's reader stays hidden even if you share “Your entire screen” — on macOS and Linux, stick to a tab, window, or second display.",
      "Before people join, open meet.google.com/new on your own, share, and check the preview.",
    ],
    tip: "Compact mode (M) parks the script right under your camera, so you keep eye contact.",
    testUrl: { label: "Open meet.google.com/new", href: "https://meet.google.com/new" },
  },
  {
    app: "Zoom",
    badge: "Window & virtual slide background support",
    winSafe: true,
    steps: [
      "Click Share, then the Basic tab.",
      "Pick the slideshow window itself (recommended on all systems). With PowerPoint Presenter View open, Zoom lists the slideshow and the presenter view as separate windows: share the slideshow one.",
      "On Windows 10 and 11, Kisukisu's reader is also excluded if you share the whole screen; on macOS and Linux, avoid “Screen” unless Kisukisu is on a second monitor.",
      "Test first at zoom.us/test — a meeting with only you in it.",
    ],
    tip: "Use Share → Advanced → “Slides as Virtual Background” for an extra-clean setup.",
    testUrl: { label: "Open zoom.us/test", href: "https://zoom.us/test" },
  },
  {
    app: "Microsoft Teams",
    badge: "Window share & PowerPoint Live ready",
    winSafe: true,
    steps: [
      "Click Share (Ctrl + Shift + E).",
      "Under Window, choose the slides window — or “PowerPoint Live”, which keeps Teams' own notes private too.",
      "On Windows 10 and 11, the Kisukisu reader is hidden from full-screen shares too; on macOS and Linux, avoid “Screen” unless Kisukisu is on a second monitor.",
      "Test first: Calendar → Meet now, alone.",
    ],
    tip: "Long script in Kisukisu, short cues in PowerPoint's notes — they work well together.",
  },
  {
    app: "WhatsApp",
    badge: "Desktop window share · Keep off phone screen",
    winSafe: true,
    steps: [
      "In a video call, choose Share screen.",
      "On the desktop app, pick the slides window (on Windows 10/11 the Kisukisu reader is also excluded if you share your full screen).",
      "On a phone the whole phone screen is shared — keep Kisukisu on your computer, not on the phone you share from.",
    ],
    tip: "WhatsApp shows the shared screen full-size: close anything private first.",
  },
  {
    app: "Webex",
    badge: "Share Application · Clean single-window capture",
    winSafe: true,
    steps: [
      "Click Share in the meeting controls bar.",
      "Pick the specific slides or IDE application window rather than your whole screen.",
      "On Windows 10/11, Kisukisu's reader stays hidden from desktop capture too; keep the reader pinned (T) beside the Webex preview strip.",
    ],
    tip: "Press F to switch focus mode on if Webex popups distract your eyes.",
  },
  {
    app: "OBS Studio",
    badge: "Window Capture & Display Capture safe (Win 10/11)",
    winSafe: true,
    steps: [
      "Add a Window Capture or Browser Source pointing specifically to your slides, IDE, or terminal — not the Kisukisu reader.",
      "On Windows 10 (2004+) & 11, Display Capture automatically skips Kisukisu's reader as long as Windows Graphics Capture (WGC) or DXGI respects display affinity.",
      "Always verify inside the OBS Preview canvas before hitting Start Recording or Start Streaming.",
    ],
    tip: "Set a 3-second countdown in Kisukisu so you have time to look into your lens after clicking Record.",
  },
  {
    app: "Discord",
    badge: "Application stream · Ideal for live code demos",
    winSafe: true,
    steps: [
      "Click Share Your Screen inside your voice channel or Stage.",
      "Choose the Applications tab and select your browser, VS Code, or slide window instead of the Screens tab.",
      "On Windows 10/11 the Kisukisu reader stays hidden even if you switch to the Screens tab; on Mac/Linux, stick to Applications.",
    ],
    tip: "Keep compact mode (M) near the top of your screen so teammates never notice you reading.",
  },
  {
    app: "Google Slides",
    badge: "Presenter view + Clicker friendly",
    winSafe: true,
    steps: [
      "Slideshow ▾ → Presenter view: slides go full-screen in one window, Google's notes in another.",
      "Share only the slideshow tab or window.",
      "Turn on clicker mode in Kisukisu: Page Down then moves whichever window you last clicked into.",
    ],
    tip: "Google's notes window is small — Kisukisu holds the full script at a readable size.",
  },
  {
    app: "PowerPoint & Keynote",
    badge: "Windowed slideshow · Best for single screen",
    winSafe: true,
    steps: [
      "PowerPoint: Slide Show → Set Up Slide Show → “Browsed by an individual (window)”.",
      "Keynote: Play → Play Slideshow in Window.",
      "Share that window only.",
    ],
    tip: "A windowed slideshow is the most reliable way to keep everything else private on a single screen.",
  },
];

export const STORY_CHAPTERS = [
  {
    step: "01",
    tag: "The workshop problem",
    title: "Built between slides and a phone under the monitor",
    body: "Kisukisu started during live 90-minute student workshops on Google Meet. Juggling a slide deck, a terminal, and speaker notes propped on a phone meant losing eye contact — and one wrong window pick away from leaking private notes to every attendee.",
  },
  {
    step: "02",
    tag: "First prototype",
    title: "A quiet ghost script that stayed out of the share",
    body: "Instead of signing up for bloated subscriptions, Kishore wrote a tiny Python overlay for a single workshop. It hovered gently beneath the webcam, kept cues bright, and asked Windows to keep it out of screen capture.",
  },
  {
    step: "03",
    tag: "The name · கிசுகிசு",
    title: "Tamil for a whisper. Slogan: “Your little secret.”",
    body: "Kisukisu (கிசுகிசு) means a hushed, private whisper between friends. That became both its soul and its slogan — a companion that whispers your next line beside the camera without stealing focus from your talk.",
  },
  {
    step: "04",
    tag: "Open to everyone",
    title: "Offline by default, shared for every speaker",
    body: "What began for one workshop grew into a cross-platform desktop and browser tool for Windows, macOS, Linux, and the web — with zero accounts, zero telemetry, and Tamil + Indic script support built in.",
  },
];

export const PREVIEW_THEMES = [
  { name: "Midnight", bg: "#141024", card: "#1E1836", text: "#F2EEFF", muted: "#756D94", accent: "#8055E8", badgeBg: "#2C2253", badgeText: "#C9B8FF", dark: true },
  { name: "OLED Black", bg: "#000000", card: "#0D0D12", text: "#FFFFFF", muted: "#6B6B7A", accent: "#8055E8", badgeBg: "#241942", badgeText: "#D4C6FF", dark: true },
  { name: "Paper White", bg: "#FFFFFF", card: "#F6F5FA", text: "#17132A", muted: "#8C87A1", accent: "#6F42E5", badgeBg: "#EDE7FF", badgeText: "#4B26B8", dark: false },
  { name: "Warm Cream", bg: "#FBF7EE", card: "#F3ECD9", text: "#2A2218", muted: "#968A76", accent: "#7C4CE0", badgeBg: "#EAE0FF", badgeText: "#4C259E", dark: false },
  { name: "Lavender", bg: "#F4F1FB", card: "#EAE3FA", text: "#1E163B", muted: "#887EA8", accent: "#8055E8", badgeBg: "#DDD2FF", badgeText: "#4B26B8", dark: false },
  { name: "Terminal", bg: "#08120B", card: "#0E1D13", text: "#A7F3C0", muted: "#3D6B4C", accent: "#34D399", badgeBg: "#12301D", badgeText: "#6EE7B7", dark: true },
];
