# -*- coding: utf-8 -*-
"""Tests for meeting helpers: pace hints, per-app guides, privacy status."""
import unittest
from unittest import mock

from kisukisu.core import meeting
from kisukisu.core import shortcuts as sc


class TestPace(unittest.TestCase):
    def test_no_target(self):
        self.assertEqual(meeting.talk_pace(120, 0, 0.5), (None, None))

    def test_on_pace(self):
        self.assertEqual(meeting.talk_pace(300, 10, 0.5)[1], "ok")

    def test_running_long(self):
        self.assertEqual(meeting.talk_pace(480, 10, 0.4), ("running long", "warn"))

    def test_over_time(self):
        self.assertEqual(meeting.talk_pace(60 * 13, 10, 0.9), ("over by 3 min", "over"))

    def test_ahead(self):
        self.assertEqual(meeting.talk_pace(120, 10, 0.8)[0], "ahead — slow down")


class TestGuides(unittest.TestCase):
    def test_every_app_has_steps(self):
        for app in ("Google Meet", "Zoom", "Microsoft Teams", "WhatsApp", "Google Slides"):
            self.assertGreaterEqual(len(meeting.APP_GUIDES[app]), 3)

    def test_privacy_status_non_windows(self):
        with mock.patch.object(meeting, "capture_exclusion_supported", return_value=False):
            head, _detail, level = meeting.privacy_status(True)
            self.assertEqual(level, "info")
            self.assertIn("window", head.lower())

    def test_privacy_status_windows(self):
        with mock.patch.object(meeting, "capture_exclusion_supported", return_value=True):
            self.assertEqual(meeting.privacy_status(True)[2], "ok")
            self.assertEqual(meeting.privacy_status(False)[2], "warn")

    def test_new_shortcuts_labelled_and_unique(self):
        self.assertIn("privacy_curtain", sc.DEFAULT_SHORTCUTS)
        self.assertEqual(sc.pretty("question"), "?")


if __name__ == "__main__":
    unittest.main()


class TestNewSettings(unittest.TestCase):
    def test_presets_are_validated(self):
        import tempfile, json
        from pathlib import Path
        from kisukisu.core.config import ConfigManager
        with tempfile.TemporaryDirectory() as d:
            Path(d, "config.json").write_text(json.dumps({
                "reader_presets": {"Workshop": {"font_size": 999, "evil": 1}, "bad": 3},
                "speed_mode": "warp", "countdown_seconds": 50}), encoding="utf-8")
            c = ConfigManager(d)
            self.assertEqual(c.get("reader_presets"), {"Workshop": {"font_size": 96}})
            self.assertEqual(c.get("speed_mode"), "wpm")
            self.assertEqual(c.get("countdown_seconds"), 10)
