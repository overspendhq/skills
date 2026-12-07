# <Vendor>

verified: unverified | YYYY-MM-DD on <plan and rough size of account>
pricing: <URL of the vendor's pricing page; fetch it, never quote from memory>

## Get the data

- **Bill:** how to read invoices or usage (CLI command, API, dashboard path).
- **Config:** how to list what is provisioned and switched on.
- **Code:** which files and imports show how the vendor is used.

## Checks

Each check: what to look at, what counts as waste, the trade-off of cutting it.

### Seats and roles
Who has a paid seat, and when did each last do the thing the seat pays for?

### Plan and add-ons
Which plan, which paid add-ons. For each add-on: is it used, and does anything
in the code or the team's process depend on it?

### Provisioned against used
For every sized resource (machines, volumes, databases, concurrency): the size
paid for against the peak and p95 actually used over 30 days.

### Idle and orphaned
Resources with no traffic, no deploys or no owner in 90 days. Resources left
behind by deleted projects.

### Usage-billed lines
The top three usage lines on the invoice. For each: what in the code produces
it, and can that be cached, batched, filtered or moved?

### Commitments
Annual against monthly, committed-use discounts, credits or startup programmes
the team qualifies for, renewal date.

### Visibility
Is there a budget alert or spend cap? Does one person own this bill?

## Traps

Things that look like waste and are not, and API or CLI quirks worth knowing.
