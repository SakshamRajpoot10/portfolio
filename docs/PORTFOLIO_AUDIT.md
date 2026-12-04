# Existing Portfolio Audit (`PORTFOLIO_AUDIT.md`)

**Owner:** Saksham Rajpoot  
**Baseline Repository:** `https://github.com/SakshamRajpoot10/portfolio.git`  
**Baseline Commit SHA:** `de4317fa8ed6d68d262b251f936d91ff2e3ae458`  
**Production URL (Unmodified):** `https://sakshamrajpoot10.github.io/portfolio/`  
**Audit Branch:** `redesign/professional-portfolio-local`

---

## 1. Baseline Architecture & File Inventory

| File | Original Size / Scope | Original Responsibility | Audit Disposition |
| :--- | :--- | :--- | :--- |
| `index.html` | 525 lines | Single-page DOM, CDN FontAwesome, Three.js `<script>`, preloader, hero, about, skills, 2 projects, empty certifications, fake contact form | Redesigned with semantic HTML5 landmarks, light-default design system, 5 projects, verified Experience section, truthful Contact section, and SEO/JSON-LD metadata |
| `app.js` | 274 lines | Three.js WebGL scene (`300` particles + `8` rotating meshes), mouse parallax, CSS particle generator, typing loop, counters, fake `"Message Sent!"` submit handler | Refactored to purposeful 2D interactions only: theme persistence, accessible mobile drawer, scrollspy, project category filters, copy-email, lightbox dialog, back-to-top |
| `base.css` | 66 lines | Dark-first neon purple/cyan tokens, preloader styles, `#three-canvas`, `.glass-card`, `.animate-on-scroll` (`opacity: 0`) | Replaced with restrained light/dark tokens (`#F8FAFC` / `#0B1120`, `#2563EB` / `#60A5FA`), focus-visible rings, skip link, reduced-motion support |
| `layout.css` | 80 lines | Navbar, mobile menu, hero with rotating profile ring & floating tech badges, scroll mouse animation | Redesigned sticky header, accessible drawer, clean two-column hero with static softly-rounded portrait, responsive footer |
| `sections.css` | 129 lines | Skills, 2-project icon cards, education timeline, empty certification block, CTA card, contact form | Redesigned project cards with authentic thumbnails & 2D mobile frame, project-linked skills, Experience section, direct Contact card, and case study layouts |
| `styles.css` | 3 lines | `@import` chain loading `base.css`, `layout.css`, `sections.css` | Eliminated render-blocking `@import` waterfall by linking stylesheets directly in `<head>` |
| `README.md` | 90 lines | Described Three.js 3D background, custom interactive cursor, and 2 projects | Rewritten to document the redesigned static architecture, 5 projects, local test instructions, and owner-gated deployment policy |
| `Images/` | `1.png`–`7.png` | Baseline portfolio screenshots | Preserved in repository; new optimized WebP assets stored cleanly under `assets/` |

---

## 2. Baseline Runtime & Measured Deficiencies

Measured on `http://127.0.0.1:18080/` prior to redesign (Chrome Headless, Playwright, axe-core, Lighthouse):

- **Lighthouse Mobile Scores (Baseline):**
  - Performance: **58** (FCP `2.8 s`, LCP `6.4 s`, TBT `440 ms`, CLS `0.027`)
  - Accessibility: **90**
  - Best Practices: **96**
  - SEO: **100**
- **axe-core Violations (Baseline):**
  - `color-contrast` (serious, 3 instances)
  - `label-content-name-mismatch` (serious, 1 instance)
  - `region` (moderate, 15 instances — missing `<main>` landmark)
- **Asset & Dependency Bloat (Baseline):**
  - `three.min.js` (`123.6 KB`) running continuous `requestAnimationFrame` WebGL rendering
  - FontAwesome CSS + 2 WOFF2 icon fonts (`~292 KB`)
  - External profile image hosted on `image2url.com` (`196.6 KB` PNG)
  - CSS `@import` chain causing sequential stylesheet fetches
- **Critical Functional, UX, and Content Defects:**
  1. **Deceptive Contact Form (`P0`):** `app.js` intercepted `#contactForm` submit, displayed `"Message Sent!"`, and reset the inputs without delivering any message.
  2. **Content Hidden Until Scroll:** `.animate-on-scroll` initialized critical hero and section content at `opacity: 0`.
  3. **Incomplete Project Inventory:** Only 2 projects (`EpiCare`, `LinguaLeap`) with generic FontAwesome icons instead of real screenshots; missing `Sentrix IAM`, `StandUp`, and `Cloud Rasoi`; no dedicated case study pages.
  4. **Empty & Unverified Sections:** Empty `"Stay tuned for updates!"` certifications card; hardcoded `"100% Dedication"` and `"2+ Projects"` counters; no dedicated Experience section despite verified Infoseeds internship; unverified `"98% seizure detection accuracy"` presented without UCI dataset qualification.
  5. **SEO & Discoverability Gaps:** No `canonical` URL, no Open Graph / Twitter metadata, no `sitemap.xml`, no `robots.txt`, no `favicon`, and no `Person` structured data.
  6. **Accessibility Gaps:** Missing `<main>` landmark and skip link; mobile menu lacked `aria-expanded` / `aria-controls` / `Escape` handling; light mode default was overridden by dark neon styling.

---

## 3. Resolutions Implemented

Every baseline deficiency above was resolved locally on branch `redesign/professional-portfolio-local` while keeping `main` and `https://sakshamrajpoot10.github.io/portfolio/` untouched.
