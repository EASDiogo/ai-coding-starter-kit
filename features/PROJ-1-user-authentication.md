# PROJ-1: User Authentication & Role Management

## Status: In Progress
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

### Pages & Component Structure
```
/login                          ← Public (only page accessible without login)
└── LoginPage
    └── LoginForm
        ├── Email Input
        ├── Password Input
        ├── Submit Button
        └── Error Alert (wrong credentials)

/admin/users                    ← Admin only
└── UserManagementPage
    ├── "Invite User" Button → CreateUserDialog
    │   ├── Full Name Input
    │   ├── Email Input
    │   ├── Role Selector (Admin / Accountant / Client)
    │   └── Send Invite Button
    ├── UserListTable
    │   └── UserRow (per user)
    │       ├── Name + Email
    │       ├── RoleBadge (color-coded)
    │       ├── StatusBadge (Active / Inactive)
    │       └── ActionMenu (Deactivate/Reactivate, Send Password Reset)
    └── ConfirmActionDialog (reusable)

Middleware (runs on every request)
├── No session → redirect to /login
├── Client role → only allow /portal/* routes
├── Accountant role → only allow /dashboard/* routes
└── Admin role → allow all routes including /admin/*
```

### Data Model
**Supabase Auth** stores: email, encrypted password, session tokens, user ID

**`profiles` table** (our extension):
| Field | Type | Description |
|-------|------|-------------|
| id | ID | Links to Supabase auth user |
| full_name | Text | Display name |
| role | Enum | admin / accountant / client |
| is_active | Boolean | Whether user can log in |
| created_at | Timestamp | Account creation date |

### Auth Flow
- Every request → Middleware checks session cookie → redirect to /login if missing
- On login → Supabase issues JWT stored in cookie → role read on each request
- Deactivated users → is_active check in middleware → force logout

### Tech Decisions
| Decision | Why |
|----------|-----|
| Supabase Auth | Handles passwords, sessions, reset emails securely out of the box |
| Profiles table | Extends auth user with role + active status |
| Next.js Middleware | Server-side session check — cannot be bypassed in browser |
| Row Level Security | Database-level safety net independent of app code |
| Cookie-based sessions | Secure and compatible with Next.js server components |

### Dependencies
- `@supabase/supabase-js` — Core Supabase client
- `@supabase/ssr` — Next.js cookie-based auth sessions

## QA Test Results
_To be added by /qa_

## Deployment
_To be added by /deploy_
