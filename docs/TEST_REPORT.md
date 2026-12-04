# Quality Assurance, Accessibility & Performance Test Report (`TEST_REPORT.md`)

**Test Date:** 2026-12-04  
**Branch Tested:** `redesign/professional-portfolio-local`  
**Environment:** Windows 11, Chrome Headless (Playwright + `@axe-core/playwright` + Lighthouse Mobile CLI), Python 3.14 static check

---

## 1. Automated Test Results (Executed After Final Edit)

| Check | Scope | Result | Measured Details |
| :--- | :--- | :--- | :--- |
| `python tests/verify_static.py` | All 6 HTML pages, `app.js`, `robots.txt`, `sitemap.xml`, `assets/` | **PASS** | Zero legacy Three.js/preloader/fake-form tokens; all local `href`/`src` resolve cleanly without leading `/` |
| Runtime Console & Network | Homepage & `/portfolio/` case study routes | **PASS** | `consoleErrors: []`, `failedRequests: []` |
| Legacy Feature Removal | Runtime DOM & JS global checks | **PASS** | `THREE` undefined, no `#three-canvas`, no `#preloader`, no `#heroParticles`, no `#contactForm` |
| Functional UI Checks | Filters, theme toggle, persistence, mobile drawer, copy email, back-to-top, lightboxes, No-JS | **PASS** | Filters: `All (5)`, `Mobile (2)`, `AI/ML (2)`; Dark mode persisted across reload; Drawer opened & closed on `Escape`; Copy email showed `"Copied sakshamrajpoot094@gmail.com to clipboard."`; No-JS showed all `5` cards; Lightboxes opened & closed on `Escape` across all 5 case studies |
| Responsive Viewport Matrix | `320`, `360`, `375`, `390`, `414`, `480`, `768`, `820`, `1024`, `1280`, `1440`, `1920` px | **PASS** | `overflow: false` and `brokenImages: 0` across all 12 widths |
| GitHub Pages `/portfolio/` Prefix | Root `/portfolio/` and all 5 `/portfolio/projects/*.html` routes | **PASS** | All images loaded (`brokenImages: []`), `overflow: false`, `lightboxOk: true` |
| `axe-core` Accessibility | Homepage Light, Homepage Dark, and all 5 case study pages | **PASS** | `0` violations across all 7 page/theme audits |

---

## 2. Lighthouse Mobile Comparison (Baseline vs. Redesigned)

*Note: Local laboratory testing conducted against `127.0.0.1` via Chrome Headless; these laboratory metrics do not represent real-user CrUX field data.*

| Metric | Baseline (Before) | Redesigned (After Final Edit) | Change |
| :--- | :--- | :--- | :--- |
| **Performance** | `58` | **`97`** | `+39` |
| **Accessibility** | `90` | **`100`** | `+10` |
| **Best Practices** | `96` | **`100`** | `+4` |
| **SEO** | `100` | **`100`** | Maintained |
| **FCP** | `2.8 s` | **`2.1 s`** | `-0.7 s` |
| **LCP** | `6.4 s` | **`2.1 s`** | `-4.3 s` |
| **Total Blocking Time (TBT)** | `440 ms` | **`0 ms`** | `-440 ms` |
| **CLS** | `0.027` | **`0`** | `-0.027` |
| **Total Byte Weight** | `~702 KiB` (reported) | **`345 KiB`** | `-51%` |

---

## 3. External Link Verification Matrix (`2026-12-04`)

| Project / Target | Destination | Exact URL | Method & Result | Publicly Usable? | Final Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Portfolio Prod (Baseline) | GitHub Pages | `https://sakshamrajpoot10.github.io/portfolio/` | Python HTTP `200` | Yes (untouched) | **PASS** |
| Resume | Local Portfolio PDF | `assets/documents/Saksham_Rajpoot_Resume.pdf` | Static check + HTTP `200` on localhost | Yes | **PASS** |
| GitHub Profile | GitHub | `https://github.com/SakshamRajpoot10` | Python HTTP `200` | Yes | **PASS** |
| LinkedIn Profile | LinkedIn | `https://www.linkedin.com/in/saksham-rajpoot-38043624b` | Python `HTTP 999` (anti-bot block to automated requests) | Unverified by script (standard LinkedIn bot block) | **UNVERIFIED (Bot-Blocked)** |
| Sentrix IAM | Source Repo | `https://github.com/SakshamRajpoot10/Sentrix-IAM` | HTTP `200` + Cloned read-only | Yes | **PASS** |
| StandUp | Source Repo | `https://github.com/SakshamRajpoot10/Growth-Streaks` | HTTP `200` + Cloned read-only | Yes | **PASS** |
| StandUp | Official Website | `https://sakshamrajpoot10.github.io/Growth-Streaks/` | Chrome `200` + Rendered UI verified | Yes | **PASS** |
| StandUp | Privacy Policy | `https://sakshamrajpoot10.github.io/Growth-Streaks/privacy-policy.html` | HTTP `200` | Yes | **PASS** |
| StandUp | PhonePe Appstore (Live App) | `https://www.phonepeappstore.com/apps/health-and-fitness/standup/com.growthstreaks.standup/?page=details&id=com.growthstreaks.standup` | Chrome `200` — verified live listing (`StandUp: Habit Alarm & Tracker`, 163 MB Verified) | Yes | **PASS** |
| Cloud Rasoi | Source Repo | `https://github.com/SakshamRajpoot10/Cloud-Rasoi` | HTTP `200` + Cloned read-only | Yes | **PASS** |
| Cloud Rasoi | Live Website (Resume Link) | `https://cloud-rasoi-app.vercel.app/` | Chrome `200` — verified live Cloud Rasoi UI | Yes | **PASS** |
| Cloud Rasoi (Legacy URL) | Vercel Preview | `https://cloud-rasoi-nine.vercel.app` | Chrome `404` (`DEPLOYMENT_NOT_FOUND`) | No | **FAIL (404 — omitted)** |
| EpiCare | Source Repo | `https://github.com/SakshamRajpoot10/EPILEPSY-MONITORING-SYSTEM-EPICARE` | HTTP `200` + Cloned read-only | Yes | **PASS** |
| LinguaLeap | Source Repo | `https://github.com/SakshamRajpoot10/Lingualeap` | HTTP `200` + Cloned read-only | Yes | **PASS** |
| LinguaLeap | Live Frontend Demo | `https://lingualeap-learning.vercel.app/` | Chrome `200` + Rendered landing page | Frontend yes (backend DB required for login) | **PASS (Qualified)** |
