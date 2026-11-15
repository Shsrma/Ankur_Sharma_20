# SECURITY AUDIT REPORT: Ankur Sharma — Smart Professional Portfolio 2.0

**Audit Date:** November 15, 2026  
**Auditor:** Senior Cybersecurity Engineer  
**Scope:** Frontend Codebase, Backend API Routes, Controllers, Environment Configurations, Privacy Boundaries

---

## 1. Executive Security Assessment

The existing codebase was evaluated against the **OWASP Top 10**, privacy preservation guidelines, and confidential data protection rules. 

Three severe vulnerabilities and privacy leaks were discovered and remediated during this upgrade:

| Vulnerability / Risk | Severity | Initial State | Remediation Implemented | Status |
|---|---|---|---|---|
| **Public Visitor Message Exposure** | **HIGH** | `TopMessages.tsx` fetched visitor contact messages via `GET /api/contact/top` and displayed them publicly. | Component removed from public DOM. Endpoint deprecated. Contact inquiries are strictly delivered to private owner relays. | **RESOLVED** |
| **Unauthenticated Project Mutations** | **CRITICAL** | `POST /api/projects`, `PUT /api/projects/:id`, `DELETE /api/projects/:id` were open without auth. | Implemented `requireAdmin` middleware checking `Authorization: Bearer <token>` or `x-admin-key`. | **RESOLVED** |
| **Unprotected Contact Management Endpoints** | **CRITICAL** | `GET /api/contact`, `PATCH /api/contact/:id/read`, `DELETE /api/contact/:id` were accessible to anyone. | Attached `requireAdmin` middleware. Unauthorized access attempts receive `401 Unauthorized`. | **RESOLVED** |
| **Corrupted Backend Environment Configuration** | **MEDIUM** | `backend/.env` contained a misplaced bash command in `MONGO_URI`. | Replaced with clean connection URI and generated admin secret keys. | **RESOLVED** |
| **Exaggerated / Fabricated Statistics** | **MEDIUM** | Fictitious testimonials and unverified stats ("50+ clients", "98% satisfaction"). | Removed all fake reviews and stats. Replaced with authentic academic and internship credentials. | **RESOLVED** |

---

## 2. API Access Control Matrix

| Endpoint | Method | Public / Protected | Middleware Applied | Purpose |
|---|---|---|---|---|
| `/health` | `GET` | Public | None | Server uptime check |
| `/api/projects` | `GET` | Public | Rate Limiter | Retrieve verified projects |
| `/api/projects/:id` | `GET` | Public | Rate Limiter | Retrieve single project details |
| `/api/projects` | `POST` | **PROTECTED** | `requireAdmin`, `validateProject` | Add new project |
| `/api/projects/:id` | `PUT` | **PROTECTED** | `requireAdmin`, `validateProject` | Update project |
| `/api/projects/:id` | `DELETE` | **PROTECTED** | `requireAdmin` | Remove project |
| `/api/contact` | `POST` | Public | `contactLimiter`, `validateContactForm` | Submit contact inquiry |
| `/api/contact` | `GET` | **PROTECTED** | `requireAdmin` | View contact inquiries |
| `/api/contact/:id/read` | `PATCH` | **PROTECTED** | `requireAdmin` | Mark message read |
| `/api/contact/:id` | `DELETE` | **PROTECTED** | `requireAdmin` | Delete contact record |

---

## 3. Privacy Preservation & Data Protection Controls

1. **Telephone Number Protection:**
   - The owner's telephone number (`+91-9414407192`) is **never rendered as plain text** on the public website.
   - It is used strictly on the frontend to construct the encoded WhatsApp protocol URL (`https://wa.me/919414407192?text=...`).
2. **Dual Email Architecture:**
   - Pre-formatted `mailto:` links are provided for both Gmail (`ankurbpradhan@gmail.com`) and Outlook (`ankurbpradhan@outlook.com`).
   - Zero mailbox scraping, IMAP/POP3 connections, or OAuth mailbox reading permissions are requested or stored.
3. **No Private Identity Exposure:**
   - Aadhaar numbers, private educational documents, home addresses, and account recovery credentials are never stored, parsed, or published.
4. **Client-Side Storage Isolation:**
   - Only `theme` (`'dark'` / `'light'`) is persisted in `localStorage`.
   - Admin portal authentication uses `sessionStorage` and backend authentication tokens; no sensitive credentials are stored in permanent `localStorage`.
