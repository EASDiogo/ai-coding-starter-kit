# PROJ-4: Document Export (PDF + CSV)

## Status: Planned
**Created:** 2026-03-25
**Last Updated:** 2026-03-25

## Dependencies
- Requires: PROJ-1 (User Authentication)
- Requires: PROJ-3 (Transaction Logs) — must have data to export

## User Stories
- As an Accountant, I want to export a client's transaction logs to PDF so that I can share a formatted report with the client or for filing
- As an Accountant, I want to export a client's transaction logs to CSV so that I can process the data in Excel or another tool
- As an Accountant, I want to apply date range filters before exporting so that the export only includes the relevant period

## Acceptance Criteria
- [ ] Accountant can trigger a PDF export of a client's transaction logs
- [ ] Accountant can trigger a CSV export of a client's transaction logs
- [ ] Export respects any active filters (date range, category) applied on the log view
- [ ] PDF export includes: client name, date range, all log entries, running total, generation date
- [ ] CSV export includes all log fields as columns (date, description, category, amount, reference, notes)
- [ ] Export file is named clearly: `[ClientName]-transactions-[YYYY-MM-DD].pdf/csv`
- [ ] Export is triggered client-side (download, not email)
- [ ] Admin can export any client's data; Accountant can only export assigned clients

## Edge Cases
- Exporting an empty log set shows a user-friendly error (no empty file generated)
- Very large exports (500+ rows) should not time out — show a loading indicator
- PDF must be legible on A4 paper (standard font sizes, no content overflow)
- CSV values with commas or line breaks are properly quoted/escaped

## Technical Requirements
- PDF: Generated client-side using a library (e.g., jsPDF or react-pdf) or server-side via API route
- CSV: Generated client-side as a Blob download
- No server storage of exports — generated on demand

---
<!-- Sections below are added by subsequent skills -->

## Tech Design (Solution Architect)
_To be added by /architecture_

## QA Test Results
_To be added by /qa_

## Deployment
_To be added by /deploy_
