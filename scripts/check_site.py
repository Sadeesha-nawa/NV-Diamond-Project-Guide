"""Validate the shareable static site and its project record before publication."""
import argparse
from datetime import date
from html.parser import HTMLParser
import json
from pathlib import Path
import shutil
import subprocess
import sys
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.references = []
        self.scripts = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if tag in ("a", "link") and "href" in attrs:
            self.references.append(attrs["href"])
        if tag in ("script", "img") and "src" in attrs:
            self.references.append(attrs["src"])
        if tag == "script" and "src" in attrs:
            self.scripts.append(attrs["src"])


def local_reference(value, ids):
    parsed = urlsplit(value)
    if parsed.scheme or parsed.netloc:
        return
    if not parsed.path:
        if parsed.fragment:
            assert unquote(parsed.fragment) in ids, f"Missing anchor: {value}"
        return
    assert not parsed.path.startswith("/"), f"Use repository-relative URLs: {value}"
    destination = DOCS.joinpath(unquote(parsed.path)).resolve()
    destination.relative_to(DOCS.resolve())
    assert destination.is_file(), f"Missing published asset: {value}"
    current = DOCS
    for part in Path(unquote(parsed.path)).parts:
        if part == ".":
            continue
        assert part in {p.name for p in current.iterdir()}, f"Filename case mismatch: {value}"
        current = current / part


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--node", default=shutil.which("node"))
    args = parser.parse_args()
    assert args.node, "Node.js is required for JavaScript syntax and project-record checks."
    page = Page()
    html = (DOCS / "index.html").read_text()
    page.feed(html)
    assert len(page.ids) == len(set(page.ids)), "Duplicate HTML IDs"
    ids = set(page.ids)
    for reference in page.references:
        local_reference(reference, ids)
    for script in page.scripts:
        subprocess.run([args.node, "--check", str(DOCS / script)], check=True)
    inspect_js = "const fs=require('fs'),vm=require('vm');const c={window:{}};vm.runInNewContext(fs.readFileSync(process.argv[1],'utf8'),c);process.stdout.write(JSON.stringify(c.window.NV_PROJECT));"
    result = subprocess.run([args.node, "-e", inspect_js, str(DOCS / "project-data.js")], check=True, capture_output=True, text=True)
    record = json.loads(result.stdout)
    assert record["schemaVersion"] == 1
    date.fromisoformat(record["reviewedAt"])
    date.fromisoformat(record["controlEvidenceDate"])
    assert record["repository"] == "https://github.com/Sadeesha-nawa/NV-Diamond-Project-Guide"
    assert record["website"] == "https://sadeesha-nawa.github.io/NV-Diamond-Project-Guide/"
    assert len(record["workstreams"]) >= 4
    assert len({w["id"] for w in record["workstreams"]}) == len(record["workstreams"])
    for workstream in record["workstreams"]:
        assert all(workstream[key] for key in ("title", "owner", "status", "evidence", "next"))
        assert workstream["kind"] in ("verified", "draft", "unreported", "measured", "inprogress")
        if workstream["kind"] == "measured":
            assert workstream["link"], "Measured work requires linked evidence"
        if workstream["link"]:
            local_reference(workstream["link"], ids)
    assert len(record["signals"]) == len({s["name"] for s in record["signals"]})
    assert {"MW_GATE", "READOUT_GATE", "LOCKIN_IN", "LOCKIN_X"}.issubset({s["name"] for s in record["signals"]})
    for signal in record["signals"]:
        assert all(signal[key] for key in ("name", "from", "to", "value", "mode", "status"))
    for milestone in record["milestones"]:
        date.fromisoformat(milestone["date"])
    assert (DOCS / ".nojekyll").exists()
    for path in DOCS.rglob("*"):
        if path.is_file() and path.suffix in (".html", ".css", ".js", ".md", ".svg"):
            content = path.read_text()
            assert "/Users/sadeesha/" not in content, f"Local path in public content: {path.name}"
            assert "appgprj_" not in content, f"Private hosting identity in public content: {path.name}"
            assert "Bearer " not in content, f"Unexpected credential string: {path.name}"
    print(f"PASS: {len(page.references)} page references; {len(page.scripts)} scripts; {len(record['workstreams'])} workstreams; {len(record['signals'])} interfaces; GitHub Pages prefix and selected publication files.")


if __name__ == "__main__":
    try:
        main()
    except (AssertionError, ValueError, subprocess.CalledProcessError) as error:
        print(f"FAIL: {error}", file=sys.stderr)
        sys.exit(1)
