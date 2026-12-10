# -*- coding: utf-8 -*-
"""Kisukisu — Screen-share guide, About, and Recently deleted."""

import os
import time
import webbrowser
from tkinter import messagebox
import customtkinter as ctk

from . import ScrollPage
from .. import components as C
from ..components import ui_font, make_pill_button, make_card, make_section, bind_wrap
from ... import __version__
from ...core.config import config
from ...utils.resource_path import resource_path
from ...core.meeting import APP_GUIDES, privacy_status
from ...core.shortcuts import pretty
from ..library_view import GITHUB_URL, ISSUES_URL


def _para(parent, theme, text, size=12, color=None, pady=(0, 6)):
    lbl = ctk.CTkLabel(parent, text=text, font=ui_font(size), text_color=color or theme.text_sub,
                       justify="left", anchor="w")
    lbl.pack(anchor="w", fill="x", pady=pady)
    bind_wrap(lbl, parent, margin=6)
    return lbl


class GuideView(ScrollPage):
    """Meeting guide: what protects the reader on this computer + exact steps per app."""

    def __init__(self, parent, app):
        super().__init__(parent, app)
        th = self.theme
        self.page_title("Meeting guide",
                        "Your audience should only ever see your slides. Here is how, app by app.")
        self._status_card()
        self._app = getattr(app, "_guide_app", None) or next(iter(APP_GUIDES))
        seg = C.make_segmented(self.content, th, list(APP_GUIDES), self._pick, self._app)
        seg.pack(anchor="w", pady=(14, 8))
        self.steps_box = ctk.CTkFrame(self.content, fg_color="transparent")
        self.steps_box.pack(fill="x")
        self._render_steps()

        card, body = make_section(self.content, th, "Before every important talk")
        card.pack(fill="x", pady=(14, 6))
        for line in ("Start a meeting with only yourself, share, and look at the preview.",
                     f"Know your privacy curtain key: {pretty(config.get('shortcuts', {}).get('privacy_curtain', 'h'))} hides the text instantly.",
                     "Set a talk length in the reader settings (gear icon) to see if you are on pace.",
                     "Compact mode (M) puts a slim strip right under your webcam, so you keep eye contact."):
            _para(body, th, "•  " + line)

    def _status_card(self):
        th = self.theme
        head, detail, level = privacy_status(bool(config.get("screen_share_invisibility", True)))
        color = {"ok": th.success, "warn": th.warning}.get(level, th.accent_light)
        card = make_card(self.content, th, corner_radius=14)
        card.configure(border_color=color)
        card.pack(fill="x")
        inner = ctk.CTkFrame(card, fg_color="transparent")
        inner.pack(fill="x", padx=18, pady=14)
        row = ctk.CTkFrame(inner, fg_color="transparent")
        row.pack(fill="x")
        ctk.CTkLabel(row, text="●", font=ui_font(14), text_color=color).pack(side="left", padx=(0, 8))
        ctk.CTkLabel(row, text=head, font=ui_font(15, "bold"), text_color=th.text_main, anchor="w").pack(side="left")
        if level == "warn":
            make_pill_button(row, "Turn on", self._enable_capture, th, primary=True, width=90, height=32).pack(side="right")
        _para(inner, th, detail, pady=(6, 0))

    def _enable_capture(self):
        config.set("screen_share_invisibility", True)
        self.app.refresh_reader("capture")
        self.app.toast("Reader hidden from screen sharing", "success")
        self.app.switch_view("guide")

    def _pick(self, name):
        self._app = name
        self.app._guide_app = name
        self._render_steps()

    def _render_steps(self):
        th = self.theme
        for w in self.steps_box.winfo_children():
            w.destroy()
        card = make_card(self.steps_box, th, corner_radius=14)
        card.pack(fill="x")
        body = ctk.CTkFrame(card, fg_color="transparent")
        body.pack(fill="x", padx=18, pady=14)
        for i, step in enumerate(APP_GUIDES[self._app], 1):
            row = ctk.CTkFrame(body, fg_color="transparent")
            row.pack(fill="x", pady=4)
            row.grid_columnconfigure(1, weight=1)
            ctk.CTkLabel(row, text=str(i), width=26, height=26, corner_radius=13, fg_color=th.selected_bg,
                         text_color=th.accent_light, font=ui_font(12, "bold")).grid(row=0, column=0, sticky="nw", padx=(0, 12))
            lbl = ctk.CTkLabel(row, text=step, font=ui_font(13), text_color=th.text_main, justify="left", anchor="w")
            lbl.grid(row=0, column=1, sticky="ew")
            bind_wrap(lbl, row, margin=46)


class AboutView(ScrollPage):
    def __init__(self, parent, app):
        super().__init__(parent, app)
        th = self.theme
        self._banner_ref = None
        self.banner_lbl = None
        try:
            from PIL import Image
            p = resource_path("assets", "banner.jpg")
            if os.path.exists(p):
                self._banner_src = Image.open(p).convert("RGB")
                self.banner_lbl = ctk.CTkLabel(self.content, text="", corner_radius=16)
                self.banner_lbl.pack(fill="x", pady=(0, 16))
                self._banner_w = 0
                self.content.bind("<Configure>", self._fit_banner, add="+")
        except Exception:
            pass

        ctk.CTkLabel(self.content, text="kisukisu.", font=ui_font(30, "bold"), text_color=th.text_main, anchor="w").pack(anchor="w")
        ctk.CTkLabel(self.content, text="கிசுகிசு  ·  Your little secret.", font=ui_font(14), text_color=th.accent_light, anchor="w").pack(anchor="w")
        ctk.CTkLabel(self.content, text=f"Version {__version__}  ·  MIT licence  ·  Open source", font=ui_font(11),
                     text_color=th.text_muted, anchor="w").pack(anchor="w", pady=(2, 12))
        row = ctk.CTkFrame(self.content, fg_color="transparent")
        row.pack(anchor="w", pady=(0, 10))
        make_pill_button(row, "Website  ↗", lambda: webbrowser.open("https://kisukisu.pages.dev"), th, primary=True, width=104, height=36).pack(side="left", padx=(0, 6))
        make_pill_button(row, "GitHub  ↗", lambda: webbrowser.open(GITHUB_URL), th, width=104, height=36).pack(side="left", padx=3)
        make_pill_button(row, "Report an issue  ↗", lambda: webbrowser.open(ISSUES_URL), th, width=140, height=36).pack(side="left", padx=3)

        self._card("What does Kisukisu mean?",
                   "Kisukisu (கிசுகிசு) is the Tamil word for a whisper — a hushed, private conversation between friends. Paired with its slogan, “Your little secret.”, it stays quietly beside you while you speak without stealing the spotlight.")
        self._card("The story behind it",
                   "It started during live 90-minute student workshops on Google Meet: juggling slides, live code demos, and notes on a phone while worrying about leaking private scripts on screen share. What began as a tiny Python stealth script grew into a calm, local-first presenter companion.\n\nNo accounts. No subscriptions just to read your own words. Built out of real workshop necessity by Kishore M and shared openly under the MIT licence.")
        self._card("Our principles",
                   "•  Built for a real problem — solve an everyday speaking frustration.\n•  Simplicity over complexity — make presenting calmer, not another dashboard to manage.\n•  Privacy by default — your scripts never leave your device.\n•  Open source for everyone — transparent, customisable and free forever.")
        self._card("Credits", "Created by Kishore M (MKishoreDev) with Python, CustomTkinter, Pillow and pystray.")

    def _card(self, title, text):
        card, body = make_section(self.content, self.theme, title)
        card.pack(fill="x", pady=6)
        _para(body, self.theme, text, 12)

    def _fit_banner(self, e):
        w = max(320, min(e.width, 1040))
        if abs(w - self._banner_w) < 24 or self.banner_lbl is None:
            return
        self._banner_w = w
        h = int(w * self._banner_src.height / self._banner_src.width)
        self._banner_ref = ctk.CTkImage(self._banner_src, size=(w, h))
        try:
            self.banner_lbl.configure(image=self._banner_ref)
        except Exception:
            pass


class TrashView(ScrollPage):
    def __init__(self, parent, app):
        super().__init__(parent, app)
        th = self.theme
        self.page_title("Recently deleted", "Deleted scripts stay here for 30 days, then are removed for good.")
        self.list_box = ctk.CTkFrame(self.content, fg_color="transparent")
        self.list_box.pack(fill="x")
        self.refresh()

    def refresh(self):
        th = self.theme
        for w in self.list_box.winfo_children():
            w.destroy()
        items = self.app.script_manager.list_trash()
        if not items:
            ctk.CTkLabel(self.list_box, text="Nothing here. Deleted scripts will appear in this list.", font=ui_font(13),
                         text_color=th.text_sub).pack(pady=40)
            return
        make_pill_button(self.list_box, "Empty trash", self._empty, th, danger=True, width=110, height=32).pack(anchor="e", pady=(0, 8))
        for s in items:
            card = make_card(self.list_box, th, corner_radius=12)
            card.pack(fill="x", pady=5)
            card.grid_columnconfigure(0, weight=1)
            left = ctk.CTkFrame(card, fg_color="transparent")
            left.grid(row=0, column=0, sticky="w", padx=16, pady=12)
            ctk.CTkLabel(left, text=s.get("title", "Untitled"), font=ui_font(14, "bold"), text_color=th.text_main, anchor="w").pack(anchor="w")
            days = max(0, 30 - int((time.time() - s.get("deleted_at", time.time())) / 86400))
            ctk.CTkLabel(left, text=f"{s.get('word_count', 0):,} words · removed for good in {days} day{'s' if days != 1 else ''}",
                         font=ui_font(11), text_color=th.text_muted, anchor="w").pack(anchor="w")
            acts = ctk.CTkFrame(card, fg_color="transparent")
            acts.grid(row=0, column=1, padx=14)
            make_pill_button(acts, "Restore", lambda sid=s["id"]: self._restore(sid), th, primary=True, width=86, height=32).pack(side="left", padx=3)
            make_pill_button(acts, "Delete forever", lambda sid=s["id"]: self._purge(sid), th, width=120, height=32).pack(side="left", padx=3)

    def _restore(self, sid):
        if self.app.script_manager.restore_script(sid):
            self.app.toast("Script restored", "success")
        self.refresh()

    def _purge(self, sid):
        if messagebox.askyesno("Delete forever", "This script will be permanently deleted. Continue?", parent=self.app):
            self.app.script_manager.purge_script(sid)
            self.refresh()

    def _empty(self):
        if messagebox.askyesno("Empty trash", "Permanently delete everything in Recently deleted?", parent=self.app):
            n = self.app.script_manager.empty_trash()
            self.app.toast(f"Deleted {n} script{'s' if n != 1 else ''} for good", "info")
            self.refresh()
