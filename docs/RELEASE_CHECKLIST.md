# Independent Engineering & Release Checklist (`RELEASE_CHECKLIST.md`)

**Branch:** `redesign/professional-portfolio-local`  
**Baseline SHA:** `de4317fa8ed6d68d262b251f936d91ff2e3ae458`  
**Deployment Gate Status:** **LOCKED — AWAITING OWNER REVIEW & EXPLICIT GITHUB PUSH AUTHORIZATION**

---

## 1. Multi-Discipline Review Passes (Phase 22)

### Senior Frontend Architect Review
- Pure semantic HTML5, modular CSS (`base.css`, `layout.css`, `sections.css`), and defensive IIFE-scoped vanilla JS (`app.js`).
- Eliminated `@import` CSS chaining, Three.js, FontAwesome, and global scope pollution.
- All primary content and all 5 project cards remain accessible and visible when JavaScript is disabled.

### Senior UI/UX Designer Review
- Neutral light theme (`#F8FAFC` / `#FFFFFF` / `#0F172A` / `#2563EB`) and dark theme (`#0B1120` / `#111827` / `#F1F5F9` / `#60A5FA`) with crisp 8px-aligned spacing, clear typographic hierarchy, and consistent card geometry (flagship Sentrix wide card + symmetric 2x2 grid on desktop).
- Restrained 2D micro-interactions (`160–220ms`) and `prefers-reduced-motion` support; zero neon glows, rotating rings, or floating badges.
- Real application screenshots used across all 5 projects, with 2D mobile device frames for StandUp.

### Technical Documentation Review
- All 5 repositories audited against manifests, backend controllers, ML notebooks, and deployment configs.
- Honest status disclosures included: Sentrix IAM (no live URL; React 19 vs README React 18 discrepancy), StandUp (live on PhonePe Appstore + official website; no raw APKs), Cloud Rasoi (H2 in-memory default; Vercel preview 404), EpiCare (experimental UCI EEG validation accuracy, non-clinical disclaimer, Django vs README note), LinguaLeap (live Vercel frontend, Express/MySQL backend note).
- Verified Infoseeds internship (`Jun 2024 – Aug 2024`, Certificate ID `info/j-in0a024/6`) and B.Tech CSE CGPA `6.1` against resume and signed Industrial Training Report; conflicting BCS report reference withheld per verification policy.

### QA & Accessibility Engineer Review
- Tested across 12 viewports (`320px` through `1920px`), light & dark themes, no-JS mode, `/portfolio/` prefix simulation, native `<dialog>` lightboxes, mobile drawer Escape handling, and copy-email interaction.
- Zero `axe-core` violations across homepage (light & dark) and all 5 case study pages; Lighthouse scores verified after final edits.

### Application Security & Privacy Review
- Zero exposed secrets, API keys, passwords, or personal phone numbers in HTML/CSS/JS or screenshots.
- External links opening new tabs use `rel="noopener noreferrer"`.
- Deceptive `"Message Sent!"` form removed; replaced with truthful clipboard copy and `mailto:` action.
- Zero third-party analytics or tracking scripts added.

### Technical Project Manager Review
- All Phases 0–25 executed locally; Phase 27 remains strictly locked.
- Zero remote writes, zero pushes, zero PRs, zero GitHub Pages mutations, and zero edits to any of the referenced project repositories.

---

## 2. Final Owner Release Gate (Locked)

- [x] Baseline `main` branch preserved at `de4317fa8ed6d68d262b251f936d91ff2e3ae458`
- [x] Local development isolated on `redesign/professional-portfolio-local`
- [x] `tests/verify_static.py` passing (6 HTML pages, local assets, `/portfolio/` relative paths)
- [x] Playwright + `axe-core` + Lighthouse QA passing after final edit
- [x] Local HTTP preview running for owner review
- [ ] **Owner Manual Inspection Approved**
- [ ] **Explicit Owner Authorization to Push & Publish to GitHub Pages**
