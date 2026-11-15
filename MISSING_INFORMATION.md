# MISSING INFORMATION & CLARIFICATION CHECKLIST

Before implementing major architectural changes and publishing external links, the following details require confirmation from the portfolio owner.

---

## Group 1: Essential Immediate Inputs (Priority for Phase 1 & 2)

### 1. Internships & Experience Alignment
- **Resume status:** The resume (`Ankur_Sharma_FlowCV_Resume_2026-05-09.pdf`) records two internships:
  1. *SkillFied Mentor* (MERN Stack Developer Intern, 01/2026 – 04/2026, Remote)
  2. *InternPe* (Web Developer Intern, 06/2024 – 07/2024, Jaipur)
- **Prompt mention:** Your prompt also mentions a third internship:
  - *Peri Technologies Pvt Ltd* (Software Development Intern, May 2026 – August 2026, New Delhi).
- **Question:** Should *Peri Technologies Pvt Ltd* be included as a completed internship, a current/ongoing internship, or kept pending until an updated resume is issued?

### 2. Missing Profile Handles & URLs
- **Naukri Profile:** What is your public Naukri profile URL? (The current codebase uses a placeholder `https://www.naukri.com/mnjuser/profile?id=&altresid`).
- **Discord:** What is your exact Discord invite link or preferred public contact format? (Currently `username: ankursharma_04180` links to `https://discord.com`).
- **Snapchat:** Should the Snapchat link be retained in the public footer/social bar, or removed to keep the focus strictly professional?

### 3. Certificate Proofs & Verification URLs
- In `public/`, we verified the authentic certificate for:
  - **IBM Cyber Security (PBEL 2.3)** with verification URL `https://courses.ibmmooc.skillsnetwork.site/certificates/37489e65c448491c9ca5ef6784b1a1c0`.
- The following 7 certifications from your resume need verification links or PDFs:
  1. *Excel Basics for Data Analysis* (IBM Coursera) — Currently has code `9CPN4R66KVSG`. Please confirm if this URL is valid.
  2. *Data Visualization and Dashboards with Excel and Cognos* (IBM Coursera) — Currently has code `TEMWUAJ378ZY`. Please confirm.
  3. *Introduction to Data Analytics* (IBM Coursera) — Currently has code `PFWPBS4274YK`. Please confirm.
  4. *Data Visualization* (Univ. of Illinois Coursera) — Currently has code `EVQWFZ76B5NB`. Please confirm.
  5. *Data Science Math Skills* (Duke Univ. Coursera) — Currently has code `37B8LNSFCB2G`. Please confirm.
  6. *Business Fundamentals for Entrepreneurs* (NPTEL) — Missing verification URL/PDF.
  7. *Management Information System* (NPTEL) — Missing verification URL/PDF.

---

## Group 2: Project Showcase & GitHub Curation (Phase 3)

### 1. Featured Projects Order & Repository URLs
Your resume and codebase highlight 5 primary projects:
1. **Hybrid Blockchain Cloud Storage System** (`github.com/Shsrma/ASproject_hybrid`)
2. **MERN Stack Authentication System** (`github.com/Shsrma/Authentication-System`)
3. **Credit Card Fraud Detection System** (`github.com/Shsrma/CCRD`)
4. **Disease Prediction System** (`github.com/Shsrma/Disease-Prediction`)
5. **Real-time Chat Application** (`github.com/Shsrma/Chat-Application-AS2`)

- **Question:** Are all 5 of these repositories public and ready for featured display? Do you have live demo URLs for any of them?

### 2. GitHub Metadata Auto-Sync
- Do you approve automatically syncing repository star counts, forks, and last-updated timestamps from your public GitHub (`github.com/Shsrma`), while keeping repository additions subject to your manual approval?

---

## Group 3: Admin & Backend Infrastructure (Phase 4 & 5)

### 1. Admin Authentication
- For the private owner dashboard (`/admin`), would you prefer email/password authentication with a secure hashed secret in the backend environment, or a one-time setup passkey?

### 2. Backend Hosting Provider
- The frontend will continue running on Netlify as requested.
- For the backend API (which powers MongoDB caching, contact forms, and admin features), do you have a preferred free/low-cost provider (such as Render, Railway, or Netlify Functions)?

---

## Summary of Decisions Confirmed in Prompt
The following items have already been confirmed by you and are treated as locked requirements:
1. **Dual Public Email:** Display both `ankurbpradhan@gmail.com` and `ankurbpradhan@outlook.com` via contact links.
2. **No Mailbox Scraping:** Email integration is strictly mailto/contact-only; no private inbox OAuth.
3. **Phone Privacy:** Raw phone number is hidden from public text; WhatsApp contact button only.
4. **Theme Default:** Dark mode default with persistent light mode option.
5. **Update Control:** Owner approval required for sensitive updates; automatic detection for low-risk repo metadata.
6. **Hosting:** Retain Netlify for the frontend.
