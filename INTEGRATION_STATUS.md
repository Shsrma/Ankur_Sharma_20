# Integration Status

## Current Status Overview

| Platform | Status | Notes |
| --- | --- | --- |
| GitHub | Not yet integrated as a live data source | Public profile link exists; live repo sync not implemented |
| LinkedIn | Public link only | URL is present; no official API integration configured |
| Naukri | Not configured | Requires explicit profile URL confirmation |
| Gmail | Contact email available | Public `mailto:` link is present |
| Outlook | Public email listed in some places | Needs explicit confirmation before stronger integration |
| DigiLocker | Not implemented | Requires explicit approved access model |
| WhatsApp | Present | Proper `wa.me` style URL appears to be used |
| Discord | Unverified | Requires user ID or invite URL |

## GitHub
Status: Planned / partial

Available now:
- Public profile URL exists in the portfolio

Missing:
- API-based public repo fetching
- Automatic project discovery
- Manual project override support
- Evolving repository metadata sync

## LinkedIn
Status: Public reference only

Available now:
- Public profile URL present in constants and marketing content

Missing:
- Official API integration if approved
- Structured experience sync or manual update process

## Naukri
Status: Pending user input

Missing:
- Profile URL
- Official integration feasibility assessment
- Permission and privacy review

## Gmail
Status: Ready for public contact flow

Available now:
- Mailto contact channel is present
- Contact form backend supports email sending through SMTP if configured

Missing:
- Confirm final email address to display publicly
- Review whether any additional Gmail integration is desired

## Outlook
Status: Partially referenced

Available now:
- Alternate email appears in content and contact setup

Missing:
- User confirmation of whether to keep it public
- Any Microsoft Graph OAuth setup if desired

## DigiLocker
Status: Not implemented

Missing:
- User authorization model
- Approved document-sharing policy
- Consent to any public verification links

## WhatsApp
Status: Functional public link

Available now:
- `wa.me`-style URL present in contact data

Missing:
- Optional greeting text confirmation
- User approval to keep number public

## Discord
Status: Pending confirmation

Missing:
- Real user ID or invitation link
- Decision on whether to expose Discord publicly

## Recommendation
The safest recommended rollout is to keep platform integrations limited to verified public links and manual content updates until the user confirms which integrations and personal details should be exposed publicly.
