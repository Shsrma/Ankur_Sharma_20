# INTEGRATION STATUS MATRIX

**Portfolio:** Ankur Sharma — Smart Professional Portfolio 2.0  
**Target Profile:** Computer Science Engineer | Full Stack Developer | AI/ML Enthusiast  
**Date:** November 15, 2026  

---

## 1. Platform Integration Overview

| Platform | Type | Current Status | Technical Feasibility | Action Required |
|---|---|---|---|---|
| **GitHub** | Code & Activity | Partial / Client-side only | High (Public REST API) | Migrate to backend cached service with rate-limit shield |
| **LinkedIn** | Professional Profile | Public Link Only | Moderate (REST API requires developer partner app) | Maintain professional link + badge; allow manual sync |
| **Naukri** | Job Portal | Not Configured | Link Only (No public API available) | Collect public profile URL; display professional badge |
| **Gmail** | Contact Flow | Mailto Link | High (Contact Link Only per Owner Preference) | Provide distinct `mailto:ankurbpradhan@gmail.com` CTA |
| **Microsoft Outlook** | Contact Flow | Mailto Link | High (Contact Link Only per Owner Preference) | Provide distinct `mailto:ankurbpradhan@outlook.com` CTA |
| **WhatsApp** | Instant Messaging | Active (`wa.me`) | High (Direct URL scheme) | Keep raw number hidden; provide formatted greeting CTA |
| **Discord** | Developer Community | Partial (Username only) | High (Direct Invite / Profile link) | Replace generic URL with verified invite or handle copy CTA |
| **Kaggle** | Data Science / ML | Public Link Only | Moderate (Public profile / Kaggle API) | Display verified profile badge, public notebooks & datasets |
| **DigiLocker** | Document Verification | Not Configured | Restricted (Requires National Partner OAuth) | Support manual certificate uploads with verified credential IDs |

---

## 2. Detailed Technical & Privacy Breakdown

### A. GitHub (`https://github.com/Shsrma`)
- **Technical Status:**
  - Client-side fetch currently exists in `src/lib/github.ts` hitting unauthenticated endpoint `https://api.github.com/users/Shsrma/repos`.
  - Limited to 60 requests/hour per visitor IP.
- **Feasibility & Recommendation:**
  - Build a backend proxy endpoint `/api/sync/github` with a 1-hour MongoDB/memory cache.
  - Automatically fetch public repo names, descriptions, languages, star count, forks, and updated dates.
  - Newly discovered repositories will be placed in a "Pending Approval" queue in the Owner Admin Dashboard before being displayed publicly.
  - No GitHub personal access tokens will ever be bundled in frontend JavaScript.

### B. LinkedIn (`https://www.linkedin.com/in/ankur-s-52686427b`)
- **Technical Status:** Direct external link in `src/data/profile.ts` and `SocialLinks.tsx`.
- **Feasibility & Recommendation:**
  - The LinkedIn Profile API v2 requires an enterprise partner application approval for private data synchronization.
  - **Sanctioned Approach:** Display a verified LinkedIn connection card with profile link, headline, and location. Prohibit scraping or unauthorized automation. Support manual experience synchronization via Admin Dashboard.

### C. Naukri
- **Technical Status:** Placeholder URL in `src/data/profile.ts`.
- **Feasibility & Recommendation:**
  - Naukri does not provide a public developer API for candidate profiles.
  - **Sanctioned Approach:** Add a verified public Naukri profile link once the owner provides the exact URL. Never attempt to automate login or store Naukri credentials.

### D. Gmail (`ankurbpradhan@gmail.com`)
- **Technical Status:** Public `mailto:` link and optional SMTP relay on backend.
- **Feasibility & Recommendation:**
  - **Confirmed Owner Preference:** Strictly contact-only.
  - Provide a quick copy button and a formatted `mailto:` link with a pre-filled subject line (`[Portfolio Inquiry] Full-Stack / Software Engineering Opportunity`).
  - No OAuth permissions or inbox access requested or stored.

### E. Microsoft Outlook (`ankurbpradhan@outlook.com`)
- **Technical Status:** Displayed as alternate contact.
- **Feasibility & Recommendation:**
  - **Confirmed Owner Preference:** Strictly contact-only.
  - Provide a distinct Outlook contact CTA button.
  - No Microsoft Graph OAuth or mailbox reading permissions.

### F. WhatsApp (`+91-9414407192`)
- **Technical Status:** Formatted as `https://wa.me/919414407192`.
- **Feasibility & Recommendation:**
  - **Confirmed Owner Preference:** Keep the raw telephone number hidden from public text.
  - Render an interactive "Chat on WhatsApp" button with pre-configured greeting (`Hi Ankur, I viewed your portfolio and would like to connect!`).
  - Do not implement automated messaging.

### G. Discord (`ankursharma_04180`)
- **Technical Status:** Username listed, but URL points generically to `https://discord.com`.
- **Feasibility & Recommendation:**
  - Offer a one-click "Copy Discord Username (`ankursharma_04180`)" button and direct deep link (`https://discord.com/users/ankursharma_04180` or invite).
  - No unapproved bot tokens or private Discord integrations.

### H. Kaggle (`https://www.kaggle.com/ankur20sharma`)
- **Technical Status:** Public profile card on `/activity` page.
- **Feasibility & Recommendation:**
  - Highlight verified Kaggle profile, featured datasets (Credit Card Fraud Detection), and symptom-based disease prediction notebooks.
  - Display public status without exposing API keys.

### I. DigiLocker
- **Technical Status:** Not implemented.
- **Feasibility & Recommendation:**
  - Official DigiLocker API integration is restricted to registered government institutions and certified educational entities.
  - **Sanctioned Approach:** Support manual upload of verified academic and technical certificates (with certificate ID, issuing date, and verification URLs) via the Admin Dashboard.
  - Never request DigiLocker credentials, OTPs, or Aadhaar numbers.

---

## 3. Connection Status Classification Standard
In the updated architecture, each platform is explicitly labeled with one of the following states:
1. `Connected & Synchronized` (e.g., GitHub Public Repositories via Backend Cache)
2. `Connected (External Profile Link)` (e.g., LinkedIn, Kaggle, WhatsApp)
3. `Manual Verification / Upload` (e.g., IBM & Coursera Certifications, Resume PDF)
4. `Pending Owner Input` (e.g., Naukri URL, Discord invite)
5. `Not Available / Protected` (e.g., DigiLocker Direct API, Private Inbox Scraping)
