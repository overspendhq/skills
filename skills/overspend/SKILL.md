---
name: overspend
description: Audit what an engineering team spends on infrastructure and tools, and find what can be cut, shrunk, moved or renegotiated. Reads the bill, the live configuration and the code together, so a finding can say which line of code is behind a charge and what would break if the charge went away. Use when asked to "audit our costs", "cut the bill", "why is Vercel/Fly/AWS so expensive", "find unused subscriptions", "what are we overpaying for", "are we over-provisioned", or before a budget review or renewal. Read-only: it reports and ranks, it never changes or cancels anything.
---

# Overspend

Find where a team's engineering spend goes and what can come out of it, with the
trade-off stated for every cut.

The audit works across three layers. Most tools read one.

1. **Bill**: what was charged, per vendor, per line item.
2. **Config**: what is provisioned and switched on right now.
3. **Code**: why it is provisioned that way, and what depends on it.

The findings worth the most sit between layers. A worker that holds a GPU seat
for ten minutes after each five-second job is invisible on the bill, looks
normal in the config, and is one constant in the code.

## Rules

- **Read-only.** Never change a plan, role, seat, machine, flag or setting, and
  never cancel anything. Each finding ends with the exact step for a human to
  run. Billing and access changes are the user's to make.
- **Never quote a price from memory.** Take every price from the user's own
  invoice or the vendor's pricing page fetched today. Vendor prices change
  faster than any playbook.
- **Measure, then claim.** A saving needs a number behind it: usage over a
  stated window, from a stated source. If you could not measure it, the finding
  says "unmeasured" and gives the query that would settle it.
- **Check what depends on it before calling it waste.** Search the code and
  config for anything that relies on the thing you want to cut. Some charges are
  load-bearing: a paid preview domain can be the only thing an auth allowlist
  trusts. Those go in "Kept on purpose", with the reason.
- **Missing access is a finding, not a stop.** If a CLI is not logged in or an
  API refuses, record what you could not see and carry on with the rest.
- **Keep secrets and people out of the report.** No tokens, no keys, no personal
  email addresses. Name seats by role or handle only when the user needs to act
  on that seat.

## Workflow

### 1. Inventory

Build the list of vendors before judging any of them. Use every source you have:

- The repo: config files (`vercel.json`, `fly.toml`, `wrangler.toml`,
  `.github/workflows/`, `docker-compose.yml`, Terraform, `supabase/`),
  dependency manifests, `.env.example`, and SDK imports. Each names a vendor.
- CLIs that are installed and logged in: `vercel`, `fly`, `wrangler`, `gh`,
  `aws`, `gcloud`, `supabase`, `stripe`.
- Connected MCP servers or connectors for billing, analytics or email.
- What the user gives you: invoices, a card or expense export, a list.

Then ask the user once for what you cannot see: "Here are the N vendors I found.
What is missing, and can you give me a card or expense export for the last three
months?" A card export is the only reliable way to find subscriptions that have
no trace in the code, and those are often the easiest cuts.

Write the inventory as a table: vendor, monthly spend, source of that number,
access you have (bill / config / code).

### 2. Audit each vendor

Look the vendor up in `playbooks/INDEX.md` and open the file it names. Read
only the files for vendors in the inventory. If the vendor is not listed, use
`playbooks/_template.md`: it covers the questions that apply to any vendor.

Start with the largest bills. Stop going deeper on a vendor when the remaining
possible saving is small next to the effort; say so in the report.

The index gives each vendor a status. "Run" playbooks came from a real audit.
"Pricing checked" playbooks have the billing model from the vendor's pricing
page on a stated date, and checks that have not been run on a real account.
"Docs only" playbooks have neither. For anything short of "Run", fetch the
pricing page first and confirm the billing model still matches before you rely
on a check.

### 3. Cross-layer pass

After the per-vendor pass, do two things that no single vendor's playbook can.

Read `references/default-stack.md` and look at the stack as a whole: the sum of
the fixed plan fees, the same job paid for at two or three vendors, the units
each vendor counts and what inflates them, which usage-billed vendors have no
ceiling set, and the growth cliffs the team is close to.

Then read `references/code-patterns.md` and look for the causes that live in
code: idle holds, polling, missing caches, builds that run when nothing
changed, retries that multiply calls, logging at a paid volume. This pass needs
the bill and config facts from step 2 to know where to look.

### 4. Write findings

Use the format in `references/finding-format.md` for every finding. Each one
carries the saving per month, the evidence, the effort, the risk, the trade-off
and the exact next step.

### 5. Report

Write `overspend/REPORT.md` in the working directory using
`references/report-template.md`, and `overspend/summary.json` beside it (schema
in the same file). If an earlier `summary.json` exists, compare against it and
open the report with what changed since the last run: new charges, savings that
landed, findings that are still open.

In chat, give the user the total, the top five findings by saving, and anything
you could not see. Then stop. Do not start fixing.

## Adding a vendor

Copy `playbooks/_template.md`, or add a section to the category file the vendor
belongs in, and add a row to `playbooks/INDEX.md`. Set the status honestly: a
check stays "Pricing checked" or "Docs only" until someone has run it on a real
account. No prices in playbooks; describe what is billed and let the audit read
the price on the day.
