# Auth

Clerk · Auth0 · WorkOS (Supabase Auth and Firebase Auth are in `databases.md`)

billing model checked: 2026-12-07, each vendor's pricing page
checks run on a real account: no

Auth bills grow in two ways: with users, and with each enterprise customer who
asks for SSO. Moving off an auth vendor is a project measured in weeks, so most
findings here are about plan, add-ons and what counts as a billable user.

## Clerk
pricing: https://clerk.com/pricing

- **Billed on:** monthly retained users (a user who returns at least 24 hours
  after signing up), monthly retained organisations, SSO and directory-sync
  connections, dashboard seats, SMS, satellite domains, protection checks,
  machine-token operations, and a percentage of volume if Clerk Billing is
  used.
- **Check:**
  - Which paid add-ons are on (enhanced B2B, enhanced administration), and is
    the feature behind each one used in the code?
  - SSO and directory-sync connections beyond the included one. One per
    enterprise customer; are any for customers who left?
  - SMS verification volume, and whether SMS is needed at all.
  - Satellite domains still pointing at something live.
  - Protection-check volume; this is its own meter.
  - Clerk Billing adds a percentage on top of the payment processor's fee.
    Count it as a payments cost.
  - Monthly against annual plan price.
- **Trap:** limits are stated per application. Several apps in one account may
  each carry their own allowance; read the invoice to see how they combine.
  Directory-sync connections begin billing on a stated date; check whether
  that date has passed.

## Auth0
pricing: https://auth0.com/pricing

- **Billed on:** monthly active users, in fixed tiers, with separate price
  lists for B2C and B2B. Usage between tiers bills at the next tier up.
  Add-ons: machine-to-machine tokens, enterprise connections, MFA, an AI
  agents add-on priced as a percentage of the base.
- **Check:**
  - Is the tenant on a B2B plan while serving consumers, or the reverse? The
    same user count costs several times more on B2B.
  - How far into the current tier is real usage? Just over a boundary means
    paying for the whole next tier.
  - Machine-to-machine token volume. Services that request a new token on
    every call instead of caching until expiry.
  - Enterprise connections beyond the included number.
  - Dev and staging tenants on paid plans.
- **Trap:** above the top published tier pricing is by negotiation. A renewal
  near that line is a `renegotiate` finding.

## WorkOS
pricing: https://workos.com/pricing

- **Billed on:** per SSO connection and per directory-sync connection, as
  separate lines with volume tiers; user management is free up to a large user
  count; audit log streams and retention; fraud checks; custom domain; support
  plan.
- **Check:**
  - Connections for churned customers. Each one bills monthly until deleted.
  - A customer with both SSO and directory sync is two connections. Is the
    cost passed on in that customer's plan?
  - Audit log streaming connections and retention volume.
  - A paid support plan nobody has used.
- **Trap:** only production environments are billed, so a large staging setup
  is not a finding.

## Cross-vendor checks

- **Two auth systems.** A database vendor's built-in auth and a dedicated auth
  vendor both active. Search the code for both SDKs.
- **Bot sign-ups.** Fake accounts raise user-based bills at the auth vendor,
  the email vendor and the analytics vendor at once. Check for sign-up
  protection.
- **The SSO line.** Sum per-connection fees and compare with what enterprise
  customers are charged for SSO.
