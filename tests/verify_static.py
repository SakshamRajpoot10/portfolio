"""Static validation checks for Saksham Rajpoot's portfolio (zero external dependencies)."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
HTML_FILES = [
    ROOT / "index.html",
    ROOT / "projects" / "sentrix-iam.html",
    ROOT / "projects" / "standup.html",
    ROOT / "projects" / "cloud-rasoi.html",
    ROOT / "projects" / "epicare.html",
    ROOT / "projects" / "lingualeap.html",
]

errors = []

def check(cond, msg):
    if not cond:
        errors.append(msg)

for f in HTML_FILES:
    check(f.exists(), f"Missing HTML file: {f}")
    if not f.exists():
        continue
    text = f.read_text(encoding="utf-8")
    rel = f.relative_to(ROOT)

    # Mandatory removals
    for forbidden in ["three.min.js", "three-canvas", "preloader", "heroParticles", "typingText", "font-awesome"]:
        check(forbidden not in text, f"{rel}: contains forbidden legacy token '{forbidden}'")

    # Required semantic/SEO/a11y elements
    check('<html lang="en"' in text, f"{rel}: missing lang='en'")
    check(len(re.findall(r"<h1\b", text)) == 1, f"{rel}: expected exactly one <h1>")
    check('<main id="main-content">' in text, f"{rel}: missing <main id='main-content'>")
    check('class="skip-link"' in text, f"{rel}: missing skip-link")
    canonical_match = re.search(r'<link\s+rel="canonical"\s+href="([^"]+)"', text)
    check(
        canonical_match is not None
        and canonical_match.group(1).startswith("https://sakshamrajpoot10.github.io/portfolio/")
        and "127.0.0.1" not in canonical_match.group(1)
        and "localhost" not in canonical_match.group(1),
        f"{rel}: invalid canonical URL",
    )
    check("noindex" not in text.lower(), f"{rel}: unexpected noindex directive")

    # Check local src/href paths resolve cleanly without leading '/'
    for attr, val in re.findall(r'(href|src)="([^"]+)"', text):
        if val.startswith(("http://", "https://", "mailto:", "data:", "#")):
            continue
        check(not val.startswith("/"), f"{rel}: root-relative path '{val}' breaks /portfolio/ GitHub Pages prefix")
        target_path = (f.parent / val.split("#")[0].split("?")[0]).resolve()
        check(target_path.exists(), f"{rel}: broken local target '{val}' -> {target_path}")

# Check JS has no fake "Message Sent!" or Three.js
app_js = (ROOT / "app.js").read_text(encoding="utf-8")
for bad in ["Message Sent!", "THREE", "requestAnimationFrame(animate)", "heroParticles"]:
    check(bad not in app_js, f"app.js: contains forbidden legacy code '{bad}'")

# Check required supporting files
for req in [
    "robots.txt",
    "sitemap.xml",
    "assets/icons/favicon.svg",
    "assets/profile/saksham-rajpoot.webp",
    "assets/profile/og-preview.png",
    "assets/documents/Saksham_Rajpoot_Resume.pdf",
    "assets/certificates/tap-academy-java-fullstack.webp",
    "assets/certificates/infoseeds-internship.webp",
]:
    check((ROOT / req).exists(), f"Missing required asset/file: {req}")

index_html = (ROOT / "index.html").read_text(encoding="utf-8")
check("?tab=repositories" not in index_html, "index.html: GitHub profile link should be https://github.com/SakshamRajpoot10")

if errors:
    print("STATIC QA FAILED:")
    for e in errors:
        print(" -", e)
    sys.exit(1)

print(f"STATIC QA PASSED: {len(HTML_FILES)} HTML pages, local assets, links, and metadata verified.")
