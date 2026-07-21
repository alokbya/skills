#!/usr/bin/env python3
"""Validate a generated explain-diff-html page without a browser.

Usage:
    python3 validate_page.py /path/to/page.html

Checks (exit code 0 = all pass):
  1. File exists, is non-empty, parses as HTML, has doctype + <title>.
  2. Self-contained: no external http(s):// or protocol-relative URLs in
     src/href/@import/url() (same-page #anchors are fine).
  3. Code blocks: a `pre { ... white-space: pre` (or pre-wrap) rule exists.
  4. Quiz: ExplainQuiz.render is called with 3-7 questions; no
     data-correct/data-answer style attributes leak correctness into markup.
  5. Required sections present: Background, Intuition, Code, Quiz.
Warnings (non-fatal) are printed for missing captions on diagrams.
"""
import re
import sys
from html.parser import HTMLParser
from pathlib import Path


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.errors = []
        self.warnings = []
        self.has_title = False
        self._in_title = False
        self.headings = []
        self._in_heading = False
        self.diagram_count = 0
        self.caption_count = 0

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if tag == "title":
            self._in_title = True
        if tag in ("h1", "h2", "h3"):
            self._in_heading = True
            self._heading_buf = []
        cls = d.get("class", "")
        if "diagram" in cls.split():
            self.diagram_count += 1
        if "diagram-caption" in cls.split():
            self.caption_count += 1
        # External resource checks
        for attr in ("src", "href"):
            v = d.get(attr)
            if v and re.match(r"^(https?:)?//", v.strip()):
                self.errors.append(f"external URL in <{tag} {attr}>: {v}")
        # Correctness leaking into markup
        for k in d:
            if re.search(r"correct|answer", k, re.I) and tag != "meta":
                self.errors.append(
                    f"attribute '{k}' on <{tag}> may leak quiz answers into the DOM")

    def handle_endtag(self, tag):
        if tag == "title":
            self._in_title = False
        if tag in ("h1", "h2", "h3") and self._in_heading:
            self.headings.append("".join(self._heading_buf).strip().lower())
            self._in_heading = False

    def handle_data(self, data):
        if self._in_title and data.strip():
            self.has_title = True
        if self._in_heading:
            self._heading_buf.append(data)


def main(path_str: str) -> int:
    path = Path(path_str)
    problems, warnings = [], []

    if not path.is_file():
        print(f"FAIL: {path} does not exist"); return 1
    text = path.read_text(encoding="utf-8", errors="replace")
    if len(text) < 500:
        problems.append("file suspiciously small; likely truncated")
    if not re.match(r"\s*<!doctype html>", text, re.I):
        problems.append("missing <!doctype html>")

    parser = PageParser()
    parser.feed(text)
    problems += parser.errors
    warnings += parser.warnings
    if not parser.has_title:
        problems.append("missing or empty <title>")

    # CSS whitespace rule for code blocks
    css_pre = re.search(r"pre\s*(?:,[^{]*)?\{[^}]*white-space\s*:\s*pre",
                        text, re.S)
    if "<pre" in text and not css_pre:
        problems.append("page has <pre> blocks but CSS lacks explicit "
                        "`white-space: pre`/`pre-wrap` on pre")

    # External CSS imports / url() fetches
    for m in re.finditer(r"@import\s+(?:url\()?['\"]?(https?:)?//", text):
        problems.append(f"external @import at offset {m.start()}")
    for m in re.finditer(r"url\(\s*['\"]?(https?:)?//", text):
        problems.append(f"external url() fetch at offset {m.start()}")

    # Quiz presence and question count
    if "ExplainQuiz.render" not in text:
        problems.append("quiz not rendered via ExplainQuiz.render")
    else:
        m = re.search(r"questions\s*:\s*\[", text)
        if m:
            # Count prompt: occurrences within the questions array region as
            # a cheap proxy for question count.
            n = len(re.findall(r"prompt\s*:", text))
            if not (3 <= n <= 7):
                problems.append(f"expected 3-7 quiz questions, found ~{n}")
        else:
            problems.append("ExplainQuiz.render called but no questions array found")

    # Required sections
    joined = " | ".join(parser.headings)
    for section in ("background", "intuition", "code", "quiz"):
        if section not in joined:
            problems.append(f"missing required section heading: {section}")

    if parser.diagram_count and parser.caption_count < parser.diagram_count:
        warnings.append(f"{parser.diagram_count} diagrams but only "
                        f"{parser.caption_count} captions; add captions so the "
                        "explanation doesn't depend on visual inspection alone")

    for w in warnings:
        print(f"WARN: {w}")
    if problems:
        for p in problems:
            print(f"FAIL: {p}")
        return 1
    print(f"OK: {path} passed all static checks "
          f"({len(text):,} bytes, {parser.diagram_count} diagrams)")
    return 0


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(__doc__); sys.exit(2)
    sys.exit(main(sys.argv[1]))
