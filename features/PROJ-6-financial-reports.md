# PROJ-6: Financial Reports

## Status: Planned
**Created:** 2026-03-25
**Last Updated:** 2026-03-25

## Dependencies
- Requires: PROJ-1 (User Authentication)
- Requires: PROJ-2 (Client Management)
- Requires: PROJ-3 (Transaction Logs) — reports are generated from transaction data
- Optional: PROJ-4 (Document Export) — reports should be exportable

## User Stories
- As an Accountant, I want to generate a Profit & Loss statement for a client for a chosen period so that I can show the financial result for that period
- As an Accountant, I want to see an income vs. expense summary grouped by category so that I can quickly spot trends
- As an Admin, I want to generate reports for any client so that I can review the firm's work

## Acceptance Criteria
- [ ] Accountant can generate a P&L report for a client by selecting a date range
- [ ] Report shows: total income, total expenses, net profit/loss, and a breakdown by category
- [ ] Report is generated from the existing transaction log data (no separate data entry)
- [ ] Report can be exported to PDF and CSV (via PROJ-4 export feature)
- [ ] Reports are view-only (not editable — edit the underlying transaction logs instead)
- [ ] Accountants can only generate reports for their assigned clients
- [ ] Admins can generate reports for any client

## Edge Cases
- Report with no transactions in the selected period shows zeros with an informational message
- Date range where start > end is rejected with a validation error
- Categories with no transactions are omitted from the breakdown (not shown as zero rows)
- Very large data sets (1000+ transactions) still generate within a reasonable time (< 3s)

## Technical Requirements
- Reports are computed on-the-fly from the `transaction_logs` table — no separate report storage
- Performance: aggregation query must complete in < 1s for up to 1000 entries

---
<!-- Sections below are added by subsequent skills -->

## Tech Design (Solution Architect)
_To be added by /architecture_

## QA Test Results
_To be added by /qa_

## Deployment
_To be added by /deploy_
