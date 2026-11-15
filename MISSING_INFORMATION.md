# Missing Information Required Before Major Updates

The project already has a strong structure, but the following items must be confirmed before major portfolio changes are published.

## Required confirmations

### Profile and Resume Data
- Latest resume version and date
- Final education details, including graduation year and CGPA
- Exact internship names, locations, and date ranges
- Current employment or internship status
- Final list of skills and technologies to highlight
- List of project names, descriptions, and relevance
- Certificates that should be public vs private

### Public Profile Links
- Final GitHub profile URL and whether all repos should be public-facing
- Final LinkedIn profile URL
- Naukri profile URL
- WhatsApp number and preferred greeting text
- Discord user ID or invite URL
- Actual Snapchat handle or whether to hide it
- Current Instagram profile handle

### Contact Information
- Preferred public email for portfolio contact
- Optional business email for project inquiries
- Preferred regional location wording for the portfolio
- Whether phone number should be public or only available via WhatsApp/contact form

### Experience and Projects
- Exact project titles and status (completed / in progress / conceptual)
- Which projects are suitable for public display
- Whether GitHub-driven repo content should be displayed as-is or manually curated
- Any client work that must remain private

### Platform Permissions
- Whether to enable any official GitHub metadata sync workflow
- Whether LinkedIn API integration is desired (with explicit app permission)
- Whether Outlook/Gmail OAuth integration should be pursued
- Whether DigiLocker document previews are allowed and what content is approved for public display

## Essential questions to ask the user
1. Can you confirm the latest resume is the single source of truth for all portfolio content?
2. Do you want the portfolio to display only the verified public information, or should it also include private/in-progress details behind a gated or manual approval flow?
3. Which public profile links and handles should be active and which should be hidden or omitted from the public site?
4. Should we prioritize a manual curated project list over automatic GitHub synchronization for now?
5. Are you comfortable enabling any official API-based integrations that require OAuth or platform-specific authorization?
6. Do you want me to keep contact channels limited to Gmail/WhatsApp/LinkedIn only, or include Outlook and Discord as additional public channels?
7. Do you want me to build the profile data layer around resume-first data, with the app reading from centralized source files rather than hardcoded scattered values?

## Suggested default approach
Until the user confirms otherwise, the safest default is:
- Use the resume as the source of truth
- Prefer manually curated public project and certification lists
- Keep only verified public links active
- Avoid scraping or unofficial access to private platform data
- Use a centralized data layer for future maintainability
