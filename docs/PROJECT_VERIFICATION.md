# Project & Resume Verification Matrix (`PROJECT_VERIFICATION.md`)

All three new reference repositories (`Sentrix-IAM`, `Growth-Streaks`, `Cloud-Rasoi`) and both existing repositories (`EPILEPSY-MONITORING-SYSTEM-EPICARE`, `Lingualeap`) were inspected read-only against actual manifests, source code, tests, screenshots, and deployment configurations.

---

## 1. Sentrix — Agentic Identity & Access Management
**Repository:** `https://github.com/SakshamRajpoot10/Sentrix-IAM`  
**Live URL Status:** Unavailable / unverified (Docker Compose, Nginx, `render.yaml`, `vercel.json` present; no verified live deployment URL).

| Feature | README Claim | Source Path | Implementation Evidence | Test Evidence | Deployment Evidence | Status | Approved Portfolio Wording |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Agent Lifecycle & Auth | API keys + JWT sessions | `backend/.../AuthController.java`, `AgentController.java`, `JwtConfig.java` | Implemented with SHA-256 keys & `jjwt` 0.12.6 | Exercised in `sdk/python/tests/test_integration.py` | Docker / `render.yaml` | Implemented in source; runtime unverified locally | Implemented AI agent registration, SHA-256 API keys, and JWT session lifecycle |
| RBAC/ABAC Policy Engine | Priority ALLOW/DENY policies | `backend/.../PolicyController.java`, `engine/ConditionMatcher.java` | Priority evaluation + enforcement modes in Java | Verified in Python E2E script | Docker / `render.yaml` | Implemented in source | Granular RBAC/ABAC policy engine with DENY-precedence evaluation |
| Behavioral ML Anomaly Detection | LSTM Autoencoder + Isolation Forest | `ml/models/`, `ml/api/routes.py`, `ml/models/saved/` | FastAPI service + `.pt` & `.joblib` saved models | `pytest` listed in `requirements.txt`; E2E calls `/predict` | `ml/Dockerfile`, `render.yaml` | Implemented in source | Behavioral anomaly detection via PyTorch LSTM Autoencoder and Isolation Forest |
| Real-Time Dashboard | React 18 + WebSocket console | `frontend/package.json`, `frontend/src/` | Uses **React 19.2.7**, Vite 8.1, Recharts, STOMP/SockJS | `oxlint` configured | `frontend/vercel.json` | Implemented in source | React 19 security console with WebSocket event feeds |
| Billing & Subscriptions | Razorpay tiered plans | `backend/.../BillingController.java`, `RazorpayConfig.java` | Razorpay Java SDK integrated in backend | None observed | None live | Implemented in source (not live commercial service) | Omitted from live service claims; noted as code-level integration |

**Discrepancies Logged:**
- `frontend/package.json` declares `react: ^19.2.7` while `README.md` says `React 18`.
- `frontend/src/services/api.ts` reads `VITE_API_BASE_URL` while `README.md` documents `VITE_API_URL`.
- `backend/build.gradle` has Spring Boot / JUnit `testImplementation` and `test {}` blocks commented out.

---

## 2. StandUp — Habit Alarm & Activity Tracker
**Repository:** `https://github.com/SakshamRajpoot10/Growth-Streaks`  
**Official Website:** `https://sakshamrajpoot10.github.io/Growth-Streaks/` (HTTP 200 Verified)  
**PhonePe Appstore Live App Listing:** `https://www.phonepeappstore.com/apps/health-and-fitness/standup/com.growthstreaks.standup/?page=details&id=com.growthstreaks.standup` (Chrome 200 Verified — live listing titled `StandUp: Habit Alarm & Tracker`, Saksham Rajpoot, 4.0 ratings, 163 MB, Verified; note that the older README path `/apps/com.growthstreaks.standup` and empty `APP_STORE_URL` in `Growth-Streaks/docs/index.html` were out of date relative to the live store listing).

| Feature | README Claim | Source Path | Implementation Evidence | Test Evidence | Deployment Evidence | Status | Approved Portfolio Wording |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Native Lock-Screen Alarms & Boot Rescheduling | AlarmManager + BootReceiver | `android/.../StandUpAlarmActivity.kt`, `StandUpAlarmReceiver.kt`, `StandUpBootReceiver.kt`, `StandUpAlarmService.kt` | Native Kotlin receivers, `STREAM_ALARM` audio, 21 ringtones | CI Android APK/AAB build workflow (`build-android.yml`) | Submitted to PhonePe Appstore (review pending) | Implemented in source | Native Android AlarmManager scheduling with lock-screen UI and reboot rescheduling |
| 30s Camera Wake-Up Check | Ephemeral posture check | `src/features/alarm/components/WakeUpCameraModal.tsx` | Expo Camera modal + verification workflow | Manual device screenshots (`03_my_routines_alarms.jpg`) | Included in Android build | Implemented in source | 30-second upright camera wake-up verification mission |
| Step Tracking & Analytics | 24/7 hardware pedometer | `src/features/fitness/services/pedometer-service.ts`, `FitnessDashboard.tsx` | Expo Sensors / step counting + 7-day trend charts | Physical Android screenshots (`04_fitness_activity_trends.jpg`) | Included in Android build | Implemented in source | Background pedometer step tracking and activity analytics |
| Offline-First SQLite & Streaks | SQLite WAL + streak calendar | `src/db/schema.ts`, `src/db/client.ts`, `HeatmapGrid.tsx` | `expo-sqlite` + Drizzle ORM + Zustand stores | Physical Android screenshots (`06_streak_calendar.jpg`) | Included in Android build | Implemented in source | Offline-first SQLite habit and streak calendar storage |
| AdMob Safety Suppression | Ads blocked during alarm/camera | `src/services/admob-service.ts` | `isAlarmOrCameraActive` state flag guards ad triggers | Source verified | Included in Android build | Implemented in source | Programmatic ad suppression during active alarms and verification |

**Qualifications Applied:** Avoided absolute claims ("zero battery drain", "guaranteed delivery on every device"); clearly stated PhonePe Appstore submission is under review and raw APKs are excluded from GitHub.

---

## 3. Cloud Rasoi — Cloud Kitchen & Food Ordering Platform
**Repository:** `https://github.com/SakshamRajpoot10/Cloud-Rasoi`  
**Live URL Status:** `https://cloud-rasoi-app.vercel.app/` (from Saksham's updated resume PDF) verified **HTTP 200** in Chrome, rendering the Cloud Rasoi ordering interface (`Cloud Rasoi | Premium Cloud Kitchens & Food Ordering`). Note: an older URL in GitHub repository metadata (`https://cloud-rasoi-nine.vercel.app`) returned HTTP 404 (`DEPLOYMENT_NOT_FOUND`).

| Feature | README Claim | Source Path | Implementation Evidence | Test Evidence | Deployment Evidence | Status | Approved Portfolio Wording |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Kitchen Discovery & Haversine Distance | Clue Meter distance in km | `frontend/src/App.jsx`, `RestaurantController.java` | Haversine math in JS + `/api/restaurants` | Verified locally running Spring Boot + Vite + Playwright screenshots | `render.yaml` & `vercel.json` present; live URL 404 | Verified locally | Location-aware kitchen discovery with Haversine distance calculation |
| Dual Search & Veg Filtering | Search kitchens/dishes + Veg toggle | `frontend/src/App.jsx`, `RestaurantController.java` | Search endpoints + global Veg Only filter | Verified locally in browser | Local runtime | Verified locally | Dual kitchen/dish search and Veg/Non-Veg filtering |
| Auth, Addresses, Cart & Checkout | H2-backed accounts, addresses, orders | `AuthController.java`, `UserAddressController.java`, `OrderController.java`, `application.yml` | Spring Security + JPA + H2 `data.sql` seed | Verified menu & cart interaction locally; `backend/src/test` empty | Default `jdbc:h2:mem:palaisdb` (non-persistent) | Verified locally (ephemeral H2) | Account management, saved addresses, cart, and checkout workflows (H2 in-memory default) |

---

## 4. EpiCare — Epilepsy Monitoring System
**Repository:** `https://github.com/SakshamRajpoot10/EPILEPSY-MONITORING-SYSTEM-EPICARE`  
**Discrepancy Found:** `README.md` mentions Node.js/Express/Firebase/React, whereas the actual repository contains a **Python Django** web portal (`EEG_website/`), serialized ML models (`XgBoostModel.pickle`, `RandomForestModel.pickle`, `DeepLearning.h5`), a **Jupyter notebook** (`student_given_data/epileptic_seizure_detection.ipynb`), and an **Android Java** client (`java/com/epicare/`).  
**Metric Qualification:** The notebook outputs `98.18%` validation accuracy for XGBoost on a resampled UCI EEG dataset (`11,500` rows, `178` features). Presented strictly as experimental benchmark validation, not clinical accuracy or medical advice.

---

## 5. LinguaLeap — Language Learning & Booking Platform
**Repository:** `https://github.com/SakshamRajpoot10/Lingualeap`  
**Live URL:** `https://lingualeap-learning.vercel.app/` (HTTP 200 Verified — React frontend loads cleanly).  
**Discrepancy Found:** `README.md` mentions MERN stack, while `Nodejs/package.json` and `elearning.sql` implement **Node.js + Express.js + MySQL**.

---

## 6. Resume, Experience & Education Verification
- **Updated Resume (`assets/documents/Saksham_Rajpoot_Resume.pdf`):** Verified B.Tech CSE (2021–2025) at Hindustan College of Science and Technology with **CGPA 6.1**, Senior Secondary (XII) 80%, LinguaLeap (Live Link), EpiCare (Jan–Mar 2025), Cloud Rasoi (Jun–Aug 2026, Live `cloud-rasoi-app.vercel.app`), Infoseeds Full Stack Intern (Jun–Aug 2024), Scrum Master role, and Chief Organizer for Gyan Jyoti 2024.
- **Tap Academy Training & Internship Certificate (`assets/certificates/tap-academy-java-fullstack.webp`):** Verified from `Saksham Rajpoot - TAAPR26007.pdf` — Certificate of Completion (`Cert. No: 17965`, `Reg. No: TAAPR26007`, dated `07-11-2026`) for **Java Full Stack Web Development** covering Java, Spring, Hibernate, HTML5, CSS3, JavaScript, React, and MySQL, signed by CEO Rohit Ravinder.
- **Infoseeds Proficiency Certificate (`assets/certificates/infoseeds-internship.webp`):** Verified signed and stamped certificate (`ID: info/j-in0a024/6`, Jun 27 – Aug 10, 2024, issued Aug 27, 2024, Delhi) covering React.js, Node.js, and MySQL. (Note: a separate academic `PROJECT_REPORT.pdf` referenced "BCS"; withheld per verification policy.)
