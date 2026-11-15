# Implementation Plan

## Phase 1: Verified Profile Source of Truth
Goal: Remove content drift by creating one canonical profile data layer.

Actions:
- Confirm the latest resume as the final source of truth
- Identify required fields: name, role, education, experience, projects, skills, links, certifications
- Create a centralized data module structure such as:
  - `src/data/profile.ts`
  - `src/data/experience.ts`
  - `src/data/projects.ts`
  - `src/data/skills.ts`
  - `src/data/certifications.ts`
  - `src/data/social-links.ts`
- Replace hardcoded values in pages and shared constants with imported data sources

Deliverable:
- No page content is authored in multiple places without a shared source

## Phase 2: Content Normalization and Resume Alignment
Goal: Ensure the portfolio reflects the user’s verified professional record.

Actions:
- Review the latest resume against live portfolio sections
- Update education, experience, internships, projects, achievements, and contact data
- Verify exact dates, titles, company names, and institutions
- Ensure job titles and responsibilities match the user’s official records

Deliverable:
- A portfolio content set that aligns with latest resume and verified proof

## Phase 3: Integration Roadmap for External Platforms
Goal: Support required platform integrations while preserving user privacy and consent.

### GitHub
- Use public APIs where possible
- Display repo metadata, languages, stars, forks, last updated date, and links
- Support manual project curation where API data is incomplete
- Avoid exposing tokens or secrets

### LinkedIn
- Display the public profile link
- Keep any official API integration behind explicit authorization
- Avoid scraping private profile data

### Naukri
- Add a profile URL only after user confirmation
- Keep manual updates if official integration is unavailable

### Gmail / Outlook
- Use mailto links and explicit contact channels
- Only enable OAuth/private mail workflows with explicit permission

### DigiLocker
- Keep any certificate ingestion behind explicit authorization
- Prefer manually uploaded and approved content

### WhatsApp / Discord
- Display only verified contact channels and expected user handles
- Respect explicit opt-in and authorization requirements

## Phase 4: Backend Hardening and Contact Form Ops
Goal: Keep the backend secure and production friendly.

Actions:
- Review SMTP environment handling
- Confirm contact email recipient logic matches user preferences
- Add admin-only middleware for sensitive endpoints in production
- Keep email sending best-effort and avoid blocking requests on failure
- Continue rate limiting and validation

## Phase 5: UX, Accessibility, and Mobile Quality
Goal: Make the portfolio polished across devices and assistive technologies.

Actions:
- Review all pages for spacing, contrast, and readability
- Check forms for keyboard accessibility and clear form error feedback
- Verify Safari/Chrome/mobile behavior against the main flows
- Audit links for broken or placeholder destinations

## Phase 6: QA and Final Deployment Readiness
Goal: Validate the site before launch.

Actions:
- Run frontend build checks
- Run backend smoke tests
- Validate contact submissions against environment settings
- Check production env variables
- Confirm image, asset, and URL paths
- Run a final cross-page QA sweep

## Recommended Order of Execution
1. Resume verification and canonical data cleanup
2. Centralize profile + social data
3. Fix platform-specific data quality issues
4. Add or refine live integrations where approved
5. Run QA and deployment checks

## Decision Gates
This plan should not proceed without user confirmation on:
- latest resume / profile status
- exact public links and handles
- priority level for GitHub integration
- approved platform integrations (e.g., DigiLocker, Outlook OAuth)
- any personal information that should not be published publicly
