# Admin passwords — forgot, change and Owner reset

**Date:** 2026-12-11
**Requested by:** Director

## Request (verbatim)

> "admin user and password or forgot password flow"

## Director's choices (2026-12-11, answered in session)

- Forgot password: **all three** —
  1. Recovery link now for the live Owner account (needs a Vercel login to the order-my-print team; see below).
  2. "Forgot password" handled by an Owner from Staff & roles, with a one-time link.
  3. "Forgot password" self-service with email + authenticator code.
- Change password: asks for the **current password only**.

## Delivered

- **omp-api 87815f3**
  - `POST /admin/auth/password/reset` — email + current 6-digit authenticator code + new password. Signs out every session. Wrong codes count towards the 5-attempt lockout; an unknown email and a wrong code get the same answer. Rate limited (5 a minute).
  - `POST /admin/auth/password` — change your own password with the current one; your other sessions are signed out.
  - `POST /admin/staff/:id/reset-password` — needs Invite & manage staff and a fresh authenticator code. Clears the person's password and authenticator, signs them out and returns a one-time link (7 days, same flow as an invitation). Nobody resets their own this way; only an Owner can reset an Owner; deactivated people must be reactivated first.
  - All three are audited (`staff.password_reset_self`, `staff.password_changed`, `staff.password_reset`). Three new e2e tests; all 122 API tests pass.
- **omp-admin c5f6cf9**
  - Sign-in: "Forgot password?" → **AD-AUTH-03 Reset your password** (email, code, new password, confirm; "Password changed" confirmation).
  - Top bar: "Your account" → **AD-ACC-01 Your account** with Change password.
  - Staff & roles: "Reset password" per person, showing the one-time link with Copy.
  - The one-time link page now reads "Choose your password", so it fits both invitations and resets.
- Checked locally end to end (wrong code refused, reset, change password, Owner reset with step-up, link page) with throwaway local accounts that were deleted afterwards.

## Not done yet

- **Live Owner recovery link:** blocked. The live database is in the order-my-print Vercel team; this Mac's Vercel login (digitechminer-3872) only sees "Digitech Miner's projects", and the Neon connector only sees an unrelated project. Once the Director runs `vercel login` with the account that owns order-my-print, run `npm run admin:reset-owner -- --email <owner email>` against the live database and hand over the link.
- **Figma:** AD-AUTH-03 and AD-ACC-01 and the Staff & roles "Reset password" action are not drawn yet.
