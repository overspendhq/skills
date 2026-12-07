---
name: overspend
description: Audit what an engineering team spends on infrastructure and tools, and find what can be cut, shrunk, moved or renegotiated. Reads the bill, the live configuration and the code together, so a finding can say which line of code is behind a charge and what would break if the charge went away. Use when asked to "audit our costs", "cut the bill", "why is Vercel/Fly/AWS so expensive", "find unused subscriptions", "what are we overpaying for", "are we over-provisioned", or before a budget review or renewal. It is read-only and never changes or cancels anything.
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
- **No access means no number.** Never put a dollar figure on a vendor whose
  bill or usage you could not read. Not from typical prices, not from team
  size, not from what the plan "usually" costs. What you may say without
  access is set out under "Establish access" below.
- **Missing access is a finding, not a stop.** Record what you could not see,
  tell the user the fastest way to open it, and carry on with the rest.
- **Never ask for a password or for a secret pasted into chat.** Access comes
  from a CLI login the user runs, a read-only key they put in an environment
  variable, or a file they export.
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

Write the inventory as a table: vendor, monthly spend (blank if you have not
seen a bill), source of that number, and access level (step 2).

**One vendor, one row.** Never group vendors into a line such as "Neon,
Upstash, Clerk, Loops: not read". A grouped row hides the fact that none of
them was looked at. Every vendor found in the code gets its own row, its own
access level and its own pass through its playbook in step 3.

### 2. Establish access

For every vendor in the inventory, work out which of these five levels you
have. It decides what you are allowed to claim.

| Level | What you can read | What you may report |
|---|---|---|
| **Full** | The account, through a logged-in CLI, an API key in the environment, or a connector | Measured findings with dollar savings |
| **Export** | An invoice or usage export the user gave you, but not the live account | Bill findings with dollar savings. Config questions for the user to check, with no saving attached |
| **Derived** | Not the vendor's account, but the team's own record of the unit the vendor bills on: a users table, a send log, an LLM usage table, analytics events | The count, and that count times the price on the vendor's pricing page fetched today, marked `estimated` and labelled "derived, not a bill". Savings sized the same way |
| **Code only** | The repo shows how the vendor is used; the account is closed to you | What the code does that drives the bill (a sample rate of 1.0, a ten-minute idle hold, a cache that is never read). Saving: `unmeasured`, plus the one number that would size it and where to find it |
| **None** | A name on a card statement or in a list | A row under "Open these next" with the step that opens it. Nothing else |

**Try every way in before settling for Code only.** For each vendor, work down
this list and stop at the first that reads the account. `references/access.md`
has the specifics per vendor.

1. A CLI that is installed and logged in.
2. A connected MCP server or connector.
3. A key that is already on this machine: the shell environment, the repo's
   local env files (`.env`, `.env.local`), or the names in the deploy
   platform's secret list. List the vendors you found keys for and ask the
   user once: "I found keys for A, B and C. May I use them for read-only
   calls?" On a yes, make `GET` requests to the vendor's own API only. Never
   print a key, never write with one, never send one anywhere else.
4. The team's own data (the Derived level above): count the billed unit in
   their database or analytics.
5. Code only.

"Code only" in the report means steps 1 to 4 were tried and failed, and the
report says which were tried.

Test access; do not assume it. A CLI can be installed and logged in to the
wrong account or team, which shows an empty list and reads as "nothing to
cut". Run one harmless read (`whoami`, list projects) and check the account
name with the user if it is not obviously theirs.

Then give the user one **access list** and ask once. For each vendor below
Full, name the single fastest way to open it:

- the login command to run (`vercel login`, `fly auth login`, `gh auth login`)
- or the read-only key to create and the environment variable to put it in
- or the exact export to download (the dashboard path to the latest invoice
  or the usage CSV)

Write the access list as a table the user can act on line by line: vendor,
why it matters (the likely size, or the finding it would size), the exact
thing to do (a command to paste, a key to create and the variable name to put
it in, or the click path to the export), and what that opens (which checks
you could then run). "Check the billing page" is not an instruction. If you
do not know the exact step, fetch the vendor's docs and find it.

Say which vendors are worth the effort: put the ones with the largest known
or likely bills first, and say plainly when a vendor is too small to bother
with. Then proceed with whatever they provide. If they provide nothing, the
audit still runs at Code only, and the report says so at the top.

Record the level for every vendor in the inventory table and in
`summary.json`.

### 3. Audit each vendor

Look the vendor up in `playbooks/INDEX.md` and open the file it names. Read
only the files for vendors in the inventory. If the vendor is not listed, use
`playbooks/_template.md`: it covers the questions that apply to any vendor.

**A closed account does not skip the playbook.** For a vendor at Code only
or Derived, still open its playbook and run every check that can be answered
from the repo: how contacts are created, what the sample rate is, which model
a call uses, whether a cache is read. Then run the overlap check in
`references/default-stack.md`: two or three vendors doing one job (three
email senders, two analytics tools) is a finding even with every account
closed. A vendor row with no finding and no "checked, nothing found" note
means the vendor was not audited.

Start with the largest bills. Stop going deeper on a vendor when the remaining
possible saving is small next to the effort; say so in the report.

The index gives each vendor a status. "Run" playbooks came from a real audit.
"Pricing checked" playbooks have the billing model from the vendor's pricing
page on a stated date, and checks that have not been run on a real account.
"Docs only" playbooks have neither. For anything short of "Run", fetch the
pricing page first and confirm the billing model still matches before you rely
on a check.

### 4. Cross-layer pass

After the per-vendor pass, do two things that no single vendor's playbook can.

Read `references/default-stack.md` and look at the stack as a whole: the sum of
the fixed plan fees, the same job paid for at two or three vendors, the units
each vendor counts and what inflates them, which usage-billed vendors have no
ceiling set, and the growth cliffs the team is close to.

Then read `references/code-patterns.md` and look for the causes that live in
code: idle holds, polling, missing caches, builds that run when nothing
changed, retries that multiply calls, logging at a paid volume. This pass needs
the bill and config facts from step 2 to know where to look.

### 5. Write findings

Use the format in `references/finding-format.md` for every finding. Each one
carries the saving per month, the evidence, the effort, the risk, the trade-off
and the exact next step.

### 6. Report

Write three files in `overspend/` in the working directory:

- `REPORT.md`, using `references/report-template.md`. It opens with the bottom
  line, a scoreboard and one ranked table of every action, so a reader gets
  the whole audit from the first screen. Status is colour-coded with the
  markers in the template.
- `REPORT.html`, the same content in `references/report-template.html`. This
  is the version to send to someone: real colour, summary tiles, findings as
  cards. Fill the template; do not restyle it.
- `summary.json` (schema in `report-template.md`). If an earlier `summary.json` exists, compare against it and
open the report with what changed since the last run: new charges, savings that
landed, findings that are still open.

In chat, give the user the total, the top five findings by saving, and the
top three rows of "Open these next" with their exact steps. The total counts measured and estimated savings only.
Unmeasured findings are reported as a count beside it, never added in. Then stop. Do not start fixing.

## Adding a vendor

Copy `playbooks/_template.md`, or add a section to the category file the vendor
belongs in, and add a row to `playbooks/INDEX.md`. Set the status honestly: a
check stays "Pricing checked" or "Docs only" until someone has run it on a real
account. No prices in playbooks; describe what is billed and let the audit read
the price on the day.
