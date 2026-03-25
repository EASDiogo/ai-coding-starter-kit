# PROJ-3: Transaction Logs

## Status: Planned
**Created:** 2026-03-25
**Last Updated:** 2026-03-25

## Dependencies
- Requires: PROJ-1 (User Authentication)
- Requires: PROJ-2 (Client Management) — logs are always scoped to a client

## User Stories
- As an Accountant, I want to create a transaction log entry for a client so that all financial activity is recorded in one place
- As an Accountant, I want to edit a transaction log entry so that I can correct mistakes
- As an Accountant, I want to delete a transaction log entry so that erroneous records can be removed
- As an Accountant, I want to filter and search transaction logs by date, type, and amount so that I can quickly find specific entries
- As an Accountant, I want to see a running total/balance for a client's logs so that I have a quick snapshot of their financials
- As an Admin, I want to view any client's transaction logs so that I can audit the firm's work

## Acceptance Criteria
- [ ] Accountant can create a log entry with: date, description, category (income/expense), amount, reference number (optional), notes (optional)
- [ ] Accountant can edit any field on an existing log entry
- [ ] Accountant can delete a log entry (with a confirmation prompt)
- [ ] Logs are listed in chronological order by date, newest first by default
- [ ] Logs can be filtered by: date range, category (income/expense), minimum/maximum amount
- [ ] Logs can be searched by description or reference number
- [ ] Running balance is shown at the top of the log list for a client
- [ ] Accountants can only see logs for their assigned clients
- [ ] Admins can see all logs for all clients

## Edge Cases
- Deleting a log entry requires explicit confirmation (no accidental deletion)
- Amount must be a positive number (direction is set by income/expense category)
- Future-dated entries are allowed but visually flagged
- Logs with no entries show an empty state with a clear call-to-action
- Very large log sets (100+ entries) are paginated or virtualized

## Technical Requirements
- Security: RLS scopes log access to assigned accountants and admins only
- Validation: Amount > 0, date required, description required (max 255 chars)
- Performance: Log list loads in < 500ms for up to 500 entries

---
<!-- Sections below are added by subsequent skills -->

## Tech Design (Solution Architect)
_To be added by /architecture_

## QA Test Results
_To be added by /qa_

## Deployment
_To be added by /deploy_
