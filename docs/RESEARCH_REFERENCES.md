# Portfolio Benchmarking & Design Decisions (`RESEARCH_REFERENCES.md`)

## 1. Benchmark References Studied

| Reference | URL | Key Strengths Observed | Adopted Patterns |
| :--- | :--- | :--- | :--- |
| **Brittany Chiang (v4)** | `brittanychiang.com` / `github.com/bchiang7/v4` | Clear section numbering (`01/`..`06/`), monospace metadata for dates and tech stacks, disciplined visual hierarchy, keyboard-accessible drawer and focus handling | Adopted numbered section kickers, `JetBrains Mono` for tags/dates/statuses, structured Experience bullet cards, and accessible focus-returning mobile navigation |
| **Lee Robinson** | `leerob.com` / `github.com/leerob/next-mdx-blog` | Editorial restraint, fast initial paint, zero decorative noise, crisp typography, clear engineering writing | Adopted uncluttered 2D typography-driven layout, concise scannable prose, and dedicated technical case study pages instead of cramming READMEs onto the homepage |
| **Josh W. Comeau** | `joshwcomeau.com` | Thoughtful reading widths, high-contrast color tokens, light/dark parity, purposeful transitions respecting `prefers-reduced-motion` | Adopted dual light/dark CSS custom property architecture, `clamp()` responsive headings, `max-width: 1200px` container, and strict reduced-motion compliance |
| **Simplefolio** | `github.com/cobiwave/simplefolio` | Recruiter-friendly linear story: Hero -> Projects -> About/Skills -> Contact; clean project thumbnails + action buttons | Adopted direct above-the-fold recruiter hook (`View Projects`, `View Resume`, social links) and 2-column project cards with authentic visual previews |
| **Portfolio Minimal & Awesome GitHub Pages Portfolios** | `github.com/nischal-vadiraj/portfolio-minimal` & `guilyx.github.io/awesome-github-pages-portfolios/` | Pure static GitHub Pages compatibility, low byte weight, fast FCP/LCP, explicit repo/live links | Retained framework-free static HTML5/CSS3/vanilla JS architecture, relative paths compatible with `/portfolio/`, and WebP image optimization |

---

## 2. Design & Engineering Decisions

1. **Neutral Light Default + Verified Dark Theme:** Defaulted to `#F8FAFC` / `#FFFFFF` with `#0F172A` headings and `#2563EB` accent, paired with a `#0B1120` / `#111827` dark theme persisted in `localStorage` and initialized synchronously in `<head>` to prevent FOUC.
2. **Zero 3D / Zero External Icon Font Overhead:** Replaced Three.js (`123.6 KB`) and FontAwesome (`~292 KB`) with inline accessible SVGs and CSS-only 2D transitions (`160-220ms`).
3. **Case-Study Architecture:** Added five static routes under `projects/` with 2D SVG architecture diagrams, authentic screenshot galleries, native `<dialog>` lightboxes, and transparent verification/limitation notes.
4. **Truthful Contact Mechanism:** Removed the deceptive form and implemented a direct email row with clipboard copy (`aria-live` status feedback) and `mailto:` composition alongside GitHub and LinkedIn.
