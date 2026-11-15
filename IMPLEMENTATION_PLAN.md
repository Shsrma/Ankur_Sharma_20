# IMPLEMENTATION PLAN: Ankur Sharma — Smart Professional Portfolio 2.0

## Overview & Architecture Strategy
This plan follows a modular, secure, and privacy-first methodology. It adheres strictly to the Owner Preferences:
- **Frontend:** Vite + React 18 + TypeScript + Tailwind CSS (hosted on Netlify).
- **Backend:** Node.js + Express + MongoDB (for sync cache, contact handling, and owner dashboard).
- **Design System:** Modern futuristic cyber aesthetic, dark mode default with persistent light mode toggle, glassmorphic cards, subtle neon glows.
- **Source of Truth:** Resume-backed central data layer in `src/data/`.
- **Change Management:** Low-risk sync (repo metadata) vs. sensitive updates (education, jobs, certs) requiring Owner Approval before publication.

---

## Phase 0: Project Inspection & Baseline Health (COMPLETED)
- [x] Full filesystem audit and dependency review.
- [x] Extraction and parsing of `public/Ankur_Sharma_FlowCV_Resume_2026-05-09.pdf`.
- [x] Identification of security vulnerabilities, privacy leaks, and broken links.
- [x] Generation of `PROJECT_AUDIT.md`, `IMPLEMENTATION_PLAN.md`, `MISSING_INFORMATION.md`, and `INTEGRATION_STATUS.md`.

---

## Phase 1: Essential Clarifications & Data Architecture Foundation
**Goal:** Lock in verified profile facts and establish the canonical data layer so all pages draw from single-source TypeScript modules.

1. **Owner Confirmation Gate:**
   - Present Phase 1 questions regarding Naukri URL, Discord ID/link, Peri Technologies internship status, and certificate proof links.
2. **Canonical Data Layer (`src/data/`):**
   - `src/data/profile.ts`: Verified biographical data, contact preferences, consented settings.
   - `src/data/experience.ts`: Internships (SkillFied Mentor, InternPe, Peri Technologies upon confirmation) with exact dates and bullet points from the resume.
   - `src/data/skills.ts`: Categorized into Programming Languages, Databases, Web Technologies, Machine Learning, Tools & Platforms, and Core CS Fundamentals.
   - `src/data/projects.ts`: Verified projects with authentic GitHub repositories, tech stacks, and bullet points.
   - `src/data/certifications.ts`: 8 official certifications with issuing bodies, platforms, verification URLs, and credential IDs.
   - `src/data/social-links.ts`: Standardized social and professional links.
3. **Immediate Cleanup:**
   - Fix broken resume link (`Ankur_Sharma_FlowCV_Resume_2026-05-09.pdf` across `Hero.tsx`, `WhyHireMe.tsx`, `Navbar.tsx`, `Contact.tsx`).
   - Remove fake testimonials (`Testimonials.tsx`) and unverified stats ("50+ clients", "98% satisfaction").
   - Fix `About.tsx` image import to use Vite asset bundling (`import profileImage from '@/assets/profile.jpeg'`).
   - Guard `localStorage` access in `src/App.tsx` and fix Vitest test suite.

---

## Phase 2: Core Portfolio Pages & Navigation Expansion
**Goal:** Deliver complete, responsive, and SEO-optimized pages for recruiters and engineering managers.

1. **Routing & Navigation Architecture:**
   - Add routes and dedicated pages:
     - `/` — Homepage (Refined Hero, verified skills preview, featured projects, experience highlights).
     - `/about` — Biography, core CS competencies, educational journey.
     - `/experience` — Dedicated timeline of internships with verified responsibilities.
     - `/skills` — Interactive categorized tech arsenal with proficiency classification.
     - `/projects` — Filterable project gallery with live demo and GitHub source links.
     - `/projects/:slug` — Deep-dive modal/page for architecture, highlights, and implementation notes.
     - `/certifications` — Interactive credential gallery with PDF preview/download and verify links.
     - `/education` — Academic background, university details, coursework, and grades.
     - `/achievements` — Hackathons, coding milestones, and technical accomplishments.
     - `/github-activity` — Live GitHub repository metrics, language breakdowns, and commit activity.
     - `/contact` — Privacy-respecting contact channels (dual mailto, WhatsApp button, form).
     - `/privacy` — Clear privacy statement on contact submissions and no-tracking policy.
2. **Theme Switcher & Mobile Responsiveness:**
   - Implement seamless Dark/Light mode toggle with `next-themes` or custom HTML class toggle, persisting choice in `localStorage`.
   - Audit and test breakpoints: 320px, 375px, 768px, 1024px, 1440px. Ensure zero horizontal scrollbars.

---

## Phase 3: GitHub Integration Engine & Rate-Limit Shield
**Goal:** Synchronize public repositories reliably without hitting rate limits or exposing tokens.

1. **Integration Architecture:**
   - Implement backend synchronization service (`backend/src/services/github.service.js`) with in-memory or MongoDB caching (TTL: 1 hour).
   - If backend is offline, frontend gracefully falls back to client-side public cache.
2. **Repository Enrichment:**
   - Capture repo name, description, primary language, star count, fork count, updated timestamp, and topics.
   - Support pinned/featured project flags so owner controls what appears top-level.
   - Implement change detection logic to flag newly pushed repositories.

---

## Phase 4: Backend Hardening & Privacy Remediation
**Goal:** Seal API endpoints and ensure bulletproof data protection.

1. **Privacy Remediation:**
   - Completely disable public exposure of messages (`GET /api/contact/top` and `TopMessages.tsx`).
   - Retain contact form submission (`POST /api/contact`) with strict rate limiting (`express-rate-limit`) and input sanitization (`express-validator`).
2. **Authentication Middleware:**
   - Implement secure admin authentication (JWT or signed HTTP-only cookies) using an environment-stored secret.
   - Protect all administrative endpoints:
     - `GET /api/contact` -> Admin only.
     - `PATCH /api/contact/:id/read` -> Admin only.
     - `DELETE /api/contact/:id` -> Admin only.
     - `POST /api/projects`, `PUT /api/projects/:id`, `DELETE /api/projects/:id` -> Admin only.
3. **Configuration Fix:**
   - Repair `backend/.env` with valid local/Atlas MongoDB URI and proper secret placeholders.

---

## Phase 5: Owner Admin Dashboard & Change Approval Engine
**Goal:** Provide the owner with a secure, private dashboard (`/admin`) to manage the portfolio without redeploying code.

1. **Authentication Flow:**
   - Secure login screen at `/admin` (protected by rate-limited auth endpoint).
2. **Management Modules:**
   - **Profile & Resume Manager:** Update summary, upload new resume PDF.
   - **Project Manager:** Add, edit, reorder, or toggle public visibility of projects.
   - **Certification Manager:** Upload certificate images/PDFs, update verification URLs.
   - **Integration Approval Queue:** View newly detected GitHub repositories or updates; approve or reject them before they reflect publicly.
   - **Inquiry Inbox:** Read and manage private contact form submissions.

---

## Phase 6: External Platform Integrations
**Goal:** Implement verified, non-intrusive integrations strictly per Owner Preferences.

1. **Gmail & Outlook:**
   - Dual contact links with custom subject lines (`mailto:ankurbpradhan@gmail.com` and `mailto:ankurbpradhan@outlook.com`).
   - Zero mailbox scraping or OAuth access to private inboxes.
2. **WhatsApp:**
   - Clean "Chat on WhatsApp" CTA linking to `https://wa.me/919414407192?text=Hi%20Ankur,%20I%20saw%20your%20portfolio...`.
   - Raw phone number remains completely hidden from public DOM/text.
3. **LinkedIn & Kaggle:**
   - Direct verified profile links with badge/stat indicators.
4. **Naukri & Discord:**
   - Connect upon owner confirmation of URLs/handles.
5. **DigiLocker:**
   - Provide manual upload verification for approved certificates; avoid any private identity credential requests.

---

## Phase 7: Quality Assurance, Security Scan & Verification
- [ ] Run full TypeScript verification (`npm run type-check`).
- [ ] Run production build (`npm run build`).
- [ ] Fix and expand test suite (`npm test`).
- [ ] Test responsive layouts across 320px, 375px, 768px, 1024px, 1440px.
- [ ] Test dark and light mode contrast compliance (WCAG AA).
- [ ] Verify keyboard accessibility and screen-reader announcements.
- [ ] Document in `TEST_REPORT.md` and `SECURITY_AUDIT.md`.

---

## Phase 8: Production Deployment & Maintainability
- [ ] Ensure Netlify SPA redirects and cache headers are active in `netlify.toml`.
- [ ] Prepare container/service deployment instructions for the Express backend.
- [ ] Generate comprehensive `DEPLOYMENT_GUIDE.md`.
- [ ] Request final owner approval before any deployment.
