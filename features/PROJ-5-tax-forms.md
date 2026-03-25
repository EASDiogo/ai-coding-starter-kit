# PROJ-5: Tax Forms

## Status: Planned
**Created:** 2026-03-25
**Last Updated:** 2026-03-25

## Dependencies
- Requires: PROJ-1 (User Authentication)
- Requires: PROJ-2 (Client Management) — forms are scoped to a client
- Optional: PROJ-3 (Transaction Logs) — some form fields may reference transaction totals

## User Stories
- As an Accountant, I want to create a tax form record for a client so that tax obligations are tracked in one place
- As an Accountant, I want to save a draft tax form and come back to complete it so that I don't lose progress
- As an Accountant, I want to mark a tax form as submitted so that I know which obligations are fulfilled
- As an Accountant, I want to delete a tax form that was created in error so that the record is clean
- As an Admin, I want to see all tax forms across all clients so that the firm's compliance status is visible

## Acceptance Criteria
- [ ] Accountant can create a tax form with: form type (VAT return, income tax, etc.), tax period (date range), status (Draft / Complete / Submitted), notes, and key financial fields (taxable income, tax amount, etc.)
- [ ] Accountant can save a form in Draft status and return to edit it
- [ ] Accountant can change form status: Draft → Complete → Submitted
- [ ] Accountant can delete a form in Draft or Complete status (Submitted forms cannot be deleted)
- [ ] Tax forms are listed per client, sorted by tax period (most recent first)
- [ ] Admin can view and edit any client's tax forms
- [ ] Accountants can only access tax forms for their assigned clients

## Edge Cases
- Submitted tax forms are locked from editing to preserve the audit trail
- Deleting a Submitted form is blocked with a clear explanation
- Two forms with the same type and period for the same client show a duplicate warning
- Empty form type list is handled gracefully (form type is a fixed list, not free text)

## Technical Requirements
- Security: RLS scopes access to assigned accountants and admins
- Form type is a predefined enum (not free text) to ensure consistency
- Tax period stored as start_date + end_date pair

---
<!-- Sections below are added by subsequent skills -->

## Tech Design (Solution Architect)
_To be added by /architecture_

## QA Test Results
_To be added by /qa_

## Deployment
_To be added by /deploy_
