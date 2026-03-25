# PROJ-2: Client Management

## Status: Planned
**Created:** 2026-03-25
**Last Updated:** 2026-03-25

## Dependencies
- Requires: PROJ-1 (User Authentication) — Admin must be authenticated; Client user accounts are created here

## User Stories
- As an Admin, I want to create a client record (firm/individual name, contact info) so that accountants have a structured entity to log work against
- As an Admin, I want to assign one or more accountants to a client so that accountants can access that client's data
- As an Admin, I want to remove an accountant from a client so that access is revoked when assignments change
- As an Admin, I want to view a list of all clients and their assigned accountants so that I have a full overview of the firm's portfolio
- As an Admin, I want to deactivate a client record so that archived clients no longer appear in active workflows

## Acceptance Criteria
- [ ] Admin can create a client with: name, contact email, phone (optional), notes (optional)
- [ ] Admin can assign one or more accountants (existing Accountant-role users) to a client
- [ ] Admin can unassign an accountant from a client
- [ ] Admin can edit client details
- [ ] Admin can deactivate/reactivate a client
- [ ] Accountants see only the clients they are assigned to
- [ ] Clients (portal users) are linked to exactly one client record
- [ ] Client list is searchable and sortable by name and status

## Edge Cases
- A client with no assigned accountant is visible to Admins but not to any Accountant
- Deactivating a client hides it from all Accountant views but data is preserved
- An accountant removed from a client loses access to all that client's logs and forms immediately
- Duplicate client names are allowed but warned about (same firm can have multiple legal entities)

## Technical Requirements
- Security: RLS ensures accountants can only query clients they are assigned to
- Data: `clients` table + `client_accountants` join table

---
<!-- Sections below are added by subsequent skills -->

## Tech Design (Solution Architect)
_To be added by /architecture_

## QA Test Results
_To be added by /qa_

## Deployment
_To be added by /deploy_
