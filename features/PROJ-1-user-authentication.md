# PROJ-1: User Authentication & Role Management

## Status: Planned
**Created:** 2026-03-25
**Last Updated:** 2026-03-25

## Dependencies
- None (foundation feature)

## User Stories
- As an Admin, I want to create user accounts with assigned roles (Admin, Accountant, Client) so that firm staff and clients can access the system with appropriate permissions
- As an Admin, I want to deactivate a user account so that former employees or clients lose access immediately
- As any user, I want to log in with my email and password so that I can access my account securely
- As any user, I want to log out of my session so that my account is protected on shared devices
- As an Admin, I want to reset a user's password so that I can help users who are locked out

## Acceptance Criteria
- [ ] Users can log in with email + password
- [ ] Three roles exist: Admin, Accountant, Client — each with distinct permissions
- [ ] Admin can create new user accounts, assigning role and email
- [ ] Admin can deactivate/reactivate a user account
- [ ] Admin can trigger a password reset for any user
- [ ] Logged-out users cannot access any protected page (redirected to login)
- [ ] Admins can view a list of all users with their role and status
- [ ] Role is displayed in the UI so users know their access level

## Edge Cases
- Attempting to log in with an incorrect password shows a generic error (no user enumeration)
- Deactivated users are immediately blocked — existing sessions are invalidated
- Admin cannot delete their own account (to prevent lockout)
- Duplicate email addresses are rejected at account creation
- Password must meet minimum security requirements (8+ chars)

## Technical Requirements
- Security: Supabase Auth (email/password) with Row Level Security enforced by role
- Session: JWT-based, server-validated on each request
- Roles stored in a `profiles` table linked to Supabase auth users

---
<!-- Sections below are added by subsequent skills -->

## Tech Design (Solution Architect)
_To be added by /architecture_

## QA Test Results
_To be added by /qa_

## Deployment
_To be added by /deploy_
