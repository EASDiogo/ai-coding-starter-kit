# Product Requirements Document

## Vision
An accounting web application for small accounting firms to digitally manage transaction logs, tax forms, and financial reports. It replaces paper-based and spreadsheet workflows by providing a structured, role-based platform where accountants can work on client data securely and clients can view their own information in a read-only portal.

## Target Users

| Role | Description | Pain Points |
|------|-------------|-------------|
| **Admin** | Firm administrator who manages user accounts and client assignments | No central place to onboard staff and clients; manual role assignment |
| **Accountant** | Staff accountant assigned to one or more clients | Disorganized logs, no version history, hard to generate consistent reports |
| **Client** | Business client of the firm (read-only) | No visibility into their own financials without calling the firm |

## Core Features (Roadmap)

| Priority | Feature | Status |
|----------|---------|--------|
| P0 (MVP) | User Authentication & Role Management | Planned |
| P0 (MVP) | Client Management | Planned |
| P0 (MVP) | Transaction Logs | Planned |
| P0 (MVP) | Document Export (PDF + CSV) | Planned |
| P1 | Tax Forms | Planned |
| P1 | Financial Reports | Planned |
| P2 | Client Portal | Planned |

## Success Metrics
- Accountants can create and export a transaction log in under 5 minutes
- Admin can onboard a new client and assign an accountant in under 2 minutes
- Zero data leakage between clients (accountants only see their assigned clients)
- All exports render correctly in PDF and CSV formats

## Constraints
- Solo developer, ship fast — keep MVP scope minimal
- Single currency (no multi-currency conversion needed)
- Web app only (no mobile native app)
- Small accounting firm scale (< 50 users, < 500 clients)

## Non-Goals
- No automatic bank feed / bank sync integration (MVP)
- No multi-currency support
- No payroll management
- No invoicing or billing (not in scope)
- No mobile app

---

Use `/requirements` to create detailed feature specifications for each item in the roadmap above.
