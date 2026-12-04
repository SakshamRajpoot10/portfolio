# Saksham Rajpoot | Software Developer & Java Full Stack Portfolio

> **Live Production Site (Unchanged Baseline):** [https://sakshamrajpoot10.github.io/portfolio/](https://sakshamrajpoot10.github.io/portfolio/)  
> **Local Development Branch:** `redesign/professional-portfolio-local`

A fast, accessible, static software engineering portfolio built with semantic HTML5, modular CSS design tokens, and vanilla JavaScript. Designed for GitHub Pages compatibility under the `/portfolio/` base path with zero build-tool overhead and zero third-party runtime animation libraries.

---

## Featured Engineering Case Studies

1. **[LinguaLeap — Language Learning & Booking Platform](projects/lingualeap.html)** ([Live Website](https://lingualeap-learning.vercel.app/) | [Source](https://github.com/SakshamRajpoot10/Lingualeap))  
   React 18, Bootstrap, Node.js, Express.js, MySQL, FullCalendar, Postman (built during Infoseeds internship).
2. **[StandUp — Habit Alarm & Activity Tracker](projects/standup.html)** ([PhonePe Appstore](https://www.phonepeappstore.com/apps/health-and-fitness/standup/com.growthstreaks.standup/?page=details&id=com.growthstreaks.standup) | [Official Website](https://sakshamrajpoot10.github.io/Growth-Streaks/) | [Source](https://github.com/SakshamRajpoot10/Growth-Streaks))  
   React Native, Expo, TypeScript, Kotlin `AlarmManager`, offline-first SQLite (WAL), hardware step counter.
3. **[Cloud Rasoi — Cloud Kitchen & Food Ordering Platform](projects/cloud-rasoi.html)** ([Live Website](https://cloud-rasoi-app.vercel.app/) | [Source](https://github.com/SakshamRajpoot10/Cloud-Rasoi))  
   Java 17, Spring Boot 3.2, React 19, Vite, REST APIs, H2 SQL, Haversine distance search.
4. **[Sentrix — Agentic Identity & Access Management](projects/sentrix-iam.html)** ([Source](https://github.com/SakshamRajpoot10/Sentrix-IAM))  
   Java 21, Spring Boot 3.3, React 19, TypeScript, FastAPI, PostgreSQL, Redis, PyTorch LSTM Autoencoder, Isolation Forest, Docker.
5. **[EpiCare — Epilepsy Monitoring System](projects/epicare.html)** ([Source](https://github.com/SakshamRajpoot10/EPILEPSY-MONITORING-SYSTEM-EPICARE))  
   Python, Django, XGBoost / Scikit-learn (UCI EEG benchmark), Java Android client, SQLite.

---

## Architecture & Project Structure

```text
Portfolio/
├── index.html                  # Main portfolio page (semantic HTML5 + JSON-LD)
├── base.css                    # Design tokens (light/dark), reset, typography, a11y primitives
├── layout.css                  # Sticky header, mobile drawer, hero, footer, back-to-top
├── sections.css                # Projects, skills, experience, about, education, contact, case studies
├── styles.css                  # Legacy manifest note (HTML links base/layout/sections directly)
├── app.js                      # Theme toggle, mobile drawer, scrollspy, filters, copy-email, lightbox
├── robots.txt                  # Search engine crawl directives
├── sitemap.xml                 # Production route sitemap
├── assets/
│   ├── icons/favicon.svg       # Lightweight SVG monogram favicon
│   ├── profile/                # Optimized WebP portrait and Open Graph preview
│   └── projects/               # Optimized WebP application screenshots per project
├── projects/
│   ├── sentrix-iam.html
│   ├── standup.html
│   ├── cloud-rasoi.html
│   ├── epicare.html
│   └── lingualeap.html
├── docs/
│   ├── PORTFOLIO_AUDIT.md
│   ├── RESEARCH_REFERENCES.md
│   ├── PROJECT_VERIFICATION.md
│   ├── TEST_REPORT.md
│   └── RELEASE_CHECKLIST.md
└── tests/
    └── verify_static.py        # Zero-dependency HTML/asset/link/path verifier
```

---

## Key Engineering & Accessibility Improvements

- **Removed 3D / Visual Bloat:** Completely removed Three.js (`123.6 KB`), WebGL rendering loops, CSS particle generators, preloader delays, typing loops, rotating rings, and FontAwesome (`~292 KB`).
- **Accessibility (WCAG 2.2 AA Target):** Added `<main>` landmark, skip-to-content link, `focus-visible` indicators, `aria-expanded` / `Escape` mobile drawer handling, native `<dialog>` screenshot lightbox, `prefers-reduced-motion` support, and verified contrast across light and dark themes.
- **Truthful Contact Workflow:** Replaced the deceptive fake form submission handler with direct email copy-to-clipboard (`aria-live` feedback) and `mailto:` composition alongside GitHub and LinkedIn links.
- **GitHub Pages `/portfolio/` Compatibility:** All internal routes and asset paths resolve cleanly using relative paths under both `/` and `/portfolio/`.

---

## Local Development & Verification

1. Start a local static server from the repository root:
   ```bash
   python -m http.server 8080 --bind 127.0.0.1
   ```
   Open [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

2. Run static validation checks:
   ```bash
   python tests/verify_static.py
   ```

---

## Deployment Policy (Owner Authorization Required)

This redesigned portfolio is staged strictly on local branch `redesign/professional-portfolio-local`.  
**No push, pull request, or GitHub Pages deployment may be executed without explicit authorization from Saksham Rajpoot.**

---

## Contact

- **Email:** [sakshamrajpoot094@gmail.com](mailto:sakshamrajpoot094@gmail.com)
- **LinkedIn:** [Saksham Rajpoot](https://www.linkedin.com/in/saksham-rajpoot-38043624b)
- **GitHub:** [SakshamRajpoot10](https://github.com/SakshamRajpoot10)
