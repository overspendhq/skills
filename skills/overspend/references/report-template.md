# Report template

Write `overspend/REPORT.md`, then the same content as `overspend/REPORT.html`
using `report-template.html`, then `overspend/summary.json`.

## How the report reads

The first screen is the whole audit: bottom line, scoreboard, every action in
one ranked table, and what to open next. Everything below that is detail a
reader looks up by name.

- **Summaries first.** The bottom line is three bullets. Each section opens
  with one sentence saying what is in it and what it adds up to. Each finding
  opens with one plain sentence: what to do and what it saves.
- **One vendor, one row.** No grouped rows anywhere.
- **Every "not read" comes with the way in.** A row that says a vendor was not
  read also says the exact step that opens it and what that would let you
  check. Take the step from `access.md` and confirm it before writing it.
- **Every unmeasured finding says how to size it:** the one number needed and
  the command, query or page that gives it.

## Colour markers

Markdown has no colour, so status is carried by these markers. Use them
exactly; the HTML template maps the same statuses to real colour.

| Marker | Finding status | | Marker | Access level |
|---|---|---|---|---|
| 🟢 | Do now: safe, sized, minutes of work | | 🟢 | Full |
| 🟡 | Decide: real saving, real trade-off | | 🟡 | Export, or config without the invoice |
| 🔵 | Project: needs engineering time | | 🟠 | Derived, or Code only |
| ⚪ | Kept on purpose | | 🔴 | Not seen |
| 🔴 | Blind spot: money you could not see | | | |

Use a marker at the start of a table row or a heading, never mid-sentence.

## REPORT.md

```markdown
# Overspend audit: <team or repo>, <date>

## Bottom line

- **Spend seen:** $<n>/month across <n> vendors. <One clause on where most of it goes.>
- **Found:** $<n>/month to save ($<measured> measured, $<estimated> estimated), plus <n> findings not yet sized.
- **Biggest blind spot:** <vendor>, <why it is probably the largest>. <The one step that opens it.>

| | Count | Saving / month |
|---|---|---|
| 🟢 Do now | <n> | $<n> |
| 🟡 Decide | <n> | $<n> |
| 🔵 Project | <n> | $<n> or "not sized" |
| ⚪ Kept on purpose | <n> | $<n> stays |
| 🔴 Not seen | <n> vendors | unknown |

Window: <dates the usage numbers cover>.

## Every action, ranked

<One sentence: how many actions, what the top three add up to.>

| | # | Action | Saving / month | Effort | Next step |
|---|---|---|---|---|---|
| 🟢 | 1 | <Vendor: verb phrase> | $<n> measured | minutes | <the exact step, short> |
| 🟡 | 2 | ... | $<n> estimated | ... | ... |
| 🔵 | 3 | ... | not sized: needs <number> | ... | ... |

Rank by saving, sized findings first. Every finding in the report has a row.

## Open these next

<One sentence: which one or two of these are worth doing and why.>

| | Vendor | Why it matters | Do this | Then I can check |
|---|---|---|---|---|
| 🔴 | <vendor> | <likely size, or the finding it would size> | <command to paste, key and variable name, or click path to the export> | <the checks this opens> |

One row per vendor below Full access, largest likely bill first. End the table
with the vendors too small to bother with, in one line of prose, by name.

## Since last audit
<Only if an earlier summary.json exists. One sentence on the net change, then a
table: finding, then, now, with 🟢 landed, 🟡 still open, 🔴 got worse.>

## Where the money goes

<One sentence: the top vendor's share and how much of the total is fixed fees.>

| | Vendor | Monthly | Share | Source | Access | Findings |
|---|---|---|---|---|---|---|
| 🟢 | Vercel | $243 | 78% | `vercel usage` | Full | #1, #4 |
| 🟠 | Loops | ~$<n> derived | n/a | users table × pricing page | Derived | #7 |
| 🟠 | Clerk | not read | n/a | n/a | Code only (tried: CLI, env key, own data) | none: checked sign-up flow, nothing found |
| 🔴 | <name on card> | not read | n/a | n/a | Not seen | n/a |

The Findings column is never blank: finding numbers, or "none: checked <what>".

## 🟢 Do now
<One sentence: count and total. Then the findings.>

## 🟡 Decide
<One sentence: count, total, and the decision that matters most. Then the findings.>

## 🔵 Project
<One sentence. Then the findings.>

## ⚪ Kept on purpose
<One sentence: what stays and what it costs. Then the charges with dependants.>

## Method
<Commands and queries run, and which ways in were tried and failed, so the
audit can be repeated.>
```

A finding inside a section looks like this:

```markdown
### 4. Vercel: turn off Speed Insights

**Turn it off: $10/month, nothing reads it.**

- **Saving:** $10/month (measured)
- **Evidence:** ...
- **Why it is this way:** ...
- **Trade-off:** ...
- **Effort:** minutes, a team owner · **Reversible:** yes
- **Next step:** ...
- **To size it:** <only when unmeasured: the number needed and where to get it>
```

The number in the heading matches the row in "Every action, ranked".

## REPORT.html

Copy `report-template.html`, keep its `<style>` block and class names exactly,
and replace the example content with the audit's. Same sections, same order,
same numbers as REPORT.md. It is one self-contained file with no scripts and
no external requests, so it can be emailed or opened from disk.

# summary.json

Write `overspend/summary.json` beside the report. It holds no names, no
addresses and no secrets, so it is safe to keep in the repo and to diff between
runs.

```json
{
  "schema": 2,
  "date": "YYYY-MM-DD",
  "window_days": 30,
  "currency": "USD",
  "monthly_spend": 0,
  "vendors": [
    { "vendor": "vercel", "monthly": 0, "access": "full" }
  ],
  "findings": [
    {
      "id": "vercel-unused-seats",
      "vendor": "vercel",
      "type": "downgrade",
      "layers": ["bill", "config"],
      "saving_monthly": 0,
      "confidence": "measured",
      "group": "do-now",
      "status": "open"
    }
  ],
  "kept": [{ "vendor": "vercel", "charge": "preview-domain", "monthly": 0 }],
  "not_seen": ["aws"]
}
```

`access` is one of `full`, `export`, `derived`, `code-only`, `none`. `monthly`
is `null` when no bill was read and nothing was derived; never a guess. A
derived figure goes in `monthly` with `"access": "derived"`.

Give each finding a stable `id` (vendor plus a short slug) so the next run can
match it and set `status` to `open`, `done` or `gone`.
