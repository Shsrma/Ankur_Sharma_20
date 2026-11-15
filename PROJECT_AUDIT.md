# PROJECT AUDIT: Ankur Sharma — Smart Professional Portfolio 2.0

**Audit Date:** November 15, 2026  
**Auditor:** Senior Full-Stack Software Architect & Cybersecurity Engineer  
**Workspace:** `D:\A\ankur-s-cyber-canvas`  
**Current Production Deployment:** [ankursharma-20.netlify.app](https://ankursharma-20.netlify.app/)

---

## 1. Executive Summary

A comprehensive architectural, security, data integrity, and code quality audit was performed on the existing portfolio project. 

The application has a solid modern foundation built with **Vite + React 18 + TypeScript + Tailwind CSS** on the frontend, accompanied by an **Express + MongoDB (Mongoose)** backend. The visual design follows a futuristic dark "cyber canvas" theme with Framer Motion transitions and Lucide icons.

However, several **critical security vulnerabilities**, **privacy leaks**, **broken assets/links**, **unverified/fabricated stats**, and **architectural gaps** must be addressed before proceeding with Portfolio 2.0.

---

## 2. Technology Stack & Dependencies

### Frontend
- **Framework & Version:** React `18.3.1`, React DOM `18.3.1`
- **Language:** TypeScript `5.8.3`
- **Build Tool:** Vite `5.4.19` (using `@vitejs/plugin-react-swc` `3.11.0`)
- **Styling:** Tailwind CSS `3.4.17`, `tailwindcss-animate` `1.0.7`, PostCSS `8.5.6`
- **Component Primitives:** Full Radix UI suite (`@radix-ui/react-*`), shadcn/ui pattern
- **Routing:** React Router DOM `6.30.1`
- **State & Server Cache:** TanStack React Query `5.83.0`
- **Animations:** Framer Motion `12.27.0`
- **Notifications:** Sonner `1.7.4`, Radix Toast
- **Analytics:** `@vercel/analytics` `1.6.1`, `@vercel/speed-insights` `1.3.1`
- **Testing:** Vitest `3.2.4`, React Testing Library `16.0.0`, JSDOM `20.0.3`

### Backend
- **Runtime:** Node.js (ES Modules `"type": "module"`)
- **Server Framework:** Express `4.19.2`
- **Database ODM:** Mongoose `8.1.0` (MongoDB)
- **Validation:** `express-validator` `7.1.0`
- **Rate Limiting:** `express-rate-limit` `7.1.5`
- **Mailer:** Nodemailer `6.9.7`
- **CORS:** `cors` `2.8.5`

---

## 3. Architecture & Routing Analysis

### Frontend Routing (`src/App.tsx`)
Currently registered routes:
- `/` -> `Index.tsx` (Hero + section overview cards)
- `/about` -> `About.tsx` (Bio, core competencies, tech stack, journey timeline, WhyHireMe)
- `/projects` -> `Projects.tsx` (Featured projects cards)
- `/certifications` -> `Certifications.tsx` (Certificates & hackathon achievements)
- `/activity` -> `Activity.tsx` (GitHub recent repos, LinkedIn summary, Kaggle notebooks)
- `/contact` -> `Contact.tsx` (Contact form, category selector, TopMessages component)
- `*` -> `NotFound.tsx` (404 error page)

### Missing Pages (Per Master Project Prompt Section 9)
The specification requires:
1. **Experience** (Currently embedded in `/about` timeline)
2. **Skills** (Currently embedded in `/about` and `OrbitalTechStack.tsx`)
3. **Project Details** (Currently no dedicated dynamic or modal route for individual project deep dives)
4. **Education** (Currently embedded in `/about` timeline)
5. **Achievements** (Currently embedded in `/certifications`)
6. **GitHub Activity** (Currently combined in `/activity` alongside LinkedIn & Kaggle)
7. **Privacy Policy** (Missing, required by Section 9 & 16.B for handling contact submissions and cookies)
8. **Admin Dashboard** (Missing route `/admin`, required for owner updates, GitHub sync review, and contact management)

### Backend Routing (`backend/src/app.js`)
- `/api/projects` -> `backend/src/routes/project.routes.js`
- `/api/contact` -> `backend/src/routes/contact.routes.js`
- `/health` -> inline status check

---

## 4. Critical Findings & Vulnerabilities

### A. Critical Security Flaws in Backend APIs
1. **Unprotected Project Mutation Endpoints:**
   - In `backend/src/routes/project.routes.js`, `POST /`, `PUT /:id`, and `DELETE /:id` have **NO authentication or authorization middleware**. Any external user or automated script can create, edit, or wipe project records.
2. **Unprotected Contact Management Endpoints:**
   - In `backend/src/routes/contact.routes.js`, `GET /` (lists all contact inquiries), `PATCH /:id/read`, and `DELETE /:id` have **NO authentication middleware**. Any unauthenticated requester can dump all visitor names, emails, phone numbers, and private messages.

### B. Severe Privacy Violation: `TopMessages` Public Message Exposure
- `backend/src/controllers/contact.controller.js` exposes `GET /api/contact/top`.
- `src/components/TopMessages.tsx` fetches recent contact submissions and publicly displays the sender's name and message on `src/pages/Contact.tsx` under the banner: *"Messages are displayed publicly for transparency"*.
- **Violation:** Master Prompt Section 4.D, 11, and 16.B explicitly state: *"Never publish inbox messages"*, *"Keep email contents private"*, and *"Never publicly expose contact messages"*. Visitors expecting a private contact form are having their messages broadcasted.

### C. Corrupted Environment Configuration
- `backend/.env` currently contains:
  ```env
  MONGO_URI=cd frontend && npm list socket.io-client
  ```
  A bash command was accidentally written into the `.env` file instead of a valid MongoDB connection string.

### D. Fabricated Testimonials & Inflated Statistics (Violation of Section 14 & 16.E)
1. `src/components/Testimonials.tsx` includes fabricated client quotes from imaginary personas ("Sarah Johnson, CTO at TechStart Inc.", "Michael Chen, PM", "Emily Rodriguez", "David Kim") and fake statistics ("50+ Happy Clients", "100+ Projects Completed", "98% Client Satisfaction").
2. `src/components/WhyHireMe.tsx` states: *"Successfully delivered 50+ projects with 98% client satisfaction rate"*.
3. `src/components/Hero.tsx` displays quick stats: *"2+ Years"*, *"50+ Happy"*, *"5.0 Star Rating"*.
- **Requirement:** Section 14 explicitly commands: *"Do not fabricate client testimonials. Do not display fake project statistics. Do not misrepresent me as a senior engineer or established freelance business owner. Position me as a Computer Science Engineering graduate with internship experience."*

### E. Broken Links and Asset Paths
1. **Resume 404 in Hero & WhyHireMe:**
   - `src/components/Hero.tsx` (L171) and `src/components/WhyHireMe.tsx` (L112) link to `/Ankur_Sharma-ResumeD.pdf`. This file does not exist in `public/`.
   - The actual resume in `public/` is `Ankur_Sharma_FlowCV_Resume_2026-05-09.pdf`.
2. **Production Asset Import Risk:**
   - In `src/pages/About.tsx` (L113), the profile image is referenced via raw string: `<img src="/src/assets/profile.jpeg" />`. In a production Vite build, `/src/` paths are not copied as static assets and will 404 in production. (In `Hero.tsx`, it is correctly imported via `import profileImage from '@/assets/profile.jpeg'`).
3. **Placeholder External Certificate Links:**
   - `src/pages/Certifications.tsx` lists NPTEL courses with generic placeholder link: `https://nptel.ac.in/certificate` rather than actual credential verification URLs.

### F. Test Suite Failure
- Running `npm test` causes Vitest to fail in `src/test/App.test.tsx`:
  ```text
  TypeError: Cannot read properties of undefined (reading 'getItem')
  at src/App.tsx:33:23
  ```
  `App.tsx` directly accesses `localStorage.getItem('theme')` without checking if `window` and `localStorage` are defined or guarded for headless/test environments.

---

## 5. Verification Against Resume & Source of Truth

We extracted and analyzed the text directly from `public/Ankur_Sharma_FlowCV_Resume_2026-05-09.pdf` and verified:

| Field | Resume Data (Source of Truth) | Current Portfolio State | Discrepancy / Action |
|---|---|---|---|
| **Full Name** | Ankur Sharma | Matches | Verified |
| **Headline / Role** | CS Engineering student, Full Stack (MERN), ML | Matches | Need to ensure consistent framing |
| **Location** | Rajasthan, India | Matches | Verified |
| **Education** | B.Tech CSE, Vivekananda Global University (2022–2026), CGPA: 7.56/10; 12th RBSE 85.5% | Matches | Verified |
| **Internships** | 1. SkillFied Mentor (01/2026 – 04/2026, Remote)<br>2. InternPe (06/2024 – 07/2024, Jaipur) | In `About.tsx` | Prompt mentions 3rd internship: *Peri Technologies Pvt Ltd (May 2026 – Aug 2026, New Delhi)*. Need confirmation. |
| **Key Projects** | 1. Hybrid Blockchain Cloud Storage System<br>2. MERN Stack Authentication System<br>3. Credit Card Fraud Detection System<br>4. Personal Portfolio Website<br>5. Disease Prediction System | In `src/data/projects.ts` | Aligns well. Need dedicated repo links and deep-dive details. |
| **Certifications** | 8 Listed in Resume:<br>- IBM Cyber Security (PBEL 2.3)<br>- Introduction to Data Analytics (IBM Coursera)<br>- Excel Basics for Data Analysis (IBM Coursera)<br>- Data Visualization & Dashboards (IBM Coursera)<br>- Data Visualization (Univ. of Illinois)<br>- Data Science Math Skills (Duke Univ.)<br>- Business Fundamentals for Entrepreneurs (NPTEL)<br>- Management Information System (NPTEL) | Listed in `Certifications.tsx` | Validated IBM certificate PDF exists in `public/`. Coursera and NPTEL verification URLs/PDFs need confirmation. |

---

## 6. GitHub Integration Health
- `src/lib/github.ts` performs a basic client-side `fetch` to `https://api.github.com/users/Shsrma/repos`.
- **Issues:**
  - Client-side calls hit GitHub's unauthenticated IP limit (60 requests/hr).
  - No caching layer, no webhook support, no automated change detection.
  - Doesn't persist or permit owner curation/approval before publishing newly created repos.

---

## 7. Deployment Configuration Analysis
- **Netlify:** `netlify.toml` is configured with Node 20, SPA redirects (`/* -> /index.html 200`), and asset caching. This matches user preference to keep Netlify for the frontend.
- **Vercel:** Project has legacy `vercel.json` and 7+ markdown guides for Vercel deployment, which can confuse maintainers.
- **Backend Hosting:** Backend is currently standalone Express + MongoDB. If frontend remains on Netlify, the backend should be hosted on a compatible free/low-cost container service (e.g., Render, Railway, or Netlify serverless functions).

---

## 8. Summary of Immediate Action Items
1. Remove `TopMessages` public display to restore visitor privacy.
2. Remove fabricated testimonials and fake statistics (`50+ clients`, etc.).
3. Fix broken resume links (`Ankur_Sharma-ResumeD.pdf` -> `Ankur_Sharma_FlowCV_Resume_2026-05-09.pdf`).
4. Fix profile image import in `About.tsx`.
5. Guard `localStorage` in `App.tsx` to fix test suite execution.
6. Centralize all profile, experience, skills, and certification data into `src/data/*.ts`.
7. Secure backend routes with authentication before exposing management capabilities.
8. Ask the owner for essential clarifications before initiating Phase 2.
