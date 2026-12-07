# Per-seat SaaS (any tool billed by user)

verified: 2026-10-30 for the seat checks, on one hosting vendor; the rest is general
pricing: the vendor's pricing page, fetched on the day

Use for design tools, project trackers, error tracking, chat, docs, password
managers, and any vendor without its own playbook that bills per user.

## Get the data

- **Bill:** the invoice: plan, seat count, billing period, renewal date.
- **Config:** the member list with role and last-active date. Most admin pages
  export it.
- **Code:** usually none. Check for SDK imports or webhooks so you know whether
  the product depends on the tool, or only people do.

## Checks

### Inactive seats
Members with no activity in 60 to 90 days, people who have left, duplicates
(work and personal address), bots.

### Free roles
Most tools have a free or cheap role: viewer, guest, commenter, read-only. List
paid members whose activity fits it.

- Trade-off: say what that person can no longer do.

### Plan tier
Which feature holds the team on its tier (SSO, audit log, a seat minimum, an
integration)? If nobody can name it, test the tier below.

### Overlap
Two tools doing one job. Recommend by usage, and name the migration cost.

### Commitment
Monthly against annual; whether an annual plan lets seats come down mid-term;
the renewal date and notice period. A renewal inside 60 days goes near the top
of the report.

### Ownership
Who is the admin, and whose card is it on? A subscription on a card belonging
to someone who left is a `visibility` finding.

## Traps

- Removing a seat can delete or lock that person's private content. Check the
  vendor's policy and say so in the trade-off.
- Annual plans often refuse seat reductions until renewal. The saving is real
  but dated.
