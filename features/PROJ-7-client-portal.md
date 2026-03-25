# PROJ-7: Client Portal (Read-Only)

## Status: Planned
**Created:** 2026-03-25
**Last Updated:** 2026-03-25

## Dependencies
- Requires: PROJ-1 (User Authentication) — clients log in as Client-role users
- Requires: PROJ-2 (Client Management) — client user linked to client record
- Requires: PROJ-3 (Transaction Logs) — clients view their own logs
- Requires: PROJ-5 (Tax Forms) — clients view their own tax form statuses
- Requires: PROJ-6 (Financial Reports) — clients can view generated reports

## User Stories
- As a Client, I want to log in to my portal and see my transaction history so that I have transparency into my own financials without contacting the firm
- As a Client, I want to see the status of my tax forms so that I know what has been filed on my behalf
- As a Client, I want to view my financial reports so that I can understand my financial position
- As a Client, I want to download a PDF of my transaction log or report so that I have my own copy

## Acceptance Criteria
- [ ] Client-role users can log in and see a dashboard limited to their own data
- [ ] Client can view (read-only) their transaction logs
- [ ] Client can view (read-only) their tax forms and statuses
- [ ] Client can view (read-only) their financial reports
- [ ] Client can download PDF exports of their own data
- [ ] Client cannot create, edit, or delete any records
- [ ] Client cannot see any other client's data
- [ ] Client UI is clearly differentiated from the Accountant/Admin UI

## Edge Cases
- Client with no data yet sees friendly empty states, not errors
- Client account must be explicitly linked to a client record by Admin — unlinked Client users see an "account not yet configured" message
- Client session timeout follows the same rules as other user sessions

## Technical Requirements
- Security: RLS enforces that Client-role users can only read rows belonging to their linked client record
- UI: Simplified read-only layout — no creation/edit controls rendered at all

---
<!-- Sections below are added by subsequent skills -->

## Tech Design (Solution Architect)
_To be added by /architecture_

## QA Test Results
_To be added by /qa_

## Deployment
_To be added by /deploy_
