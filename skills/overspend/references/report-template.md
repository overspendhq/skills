# Report template

Write the report to `overspend/REPORT.md`.

```markdown
# Overspend audit: <team or repo>, <date>

**Monthly spend seen:** $<n> across <n> vendors
**Savings found:** $<n>/month ($<measured> measured, $<estimated> estimated)
**Not sized:** <n> findings marked unmeasured, not counted in the total
**Access:** <n> vendors read in full, <n> from exports, <n> from code only, <n> not seen
**Window:** <dates the usage numbers cover>

<Two or three sentences: where the money goes, the largest single finding, and
what could not be seen.>

## Since last audit
<Only if an earlier summary.json exists: new charges, savings that landed,
findings still open.>

## Where the money goes
| Vendor | Monthly | Share | Source | Access level |
|---|---|---|---|---|

## Do now
<findings>

## Decide
<findings>

## Project
<findings>

## Kept on purpose
<charges with dependants>

## Not seen
<Every vendor below Full access: its level, what that kept you from checking,
and the fastest way to open it (login command, read-only key, or the export
to download). Largest likely bills first.>

## Method
<Commands and queries run, so the audit can be repeated.>
```

# summary.json

Write `overspend/summary.json` beside the report. It holds no names, no
addresses and no secrets, so it is safe to keep in the repo and to diff between
runs.

```json
{
  "schema": 1,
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

`access` is one of `full`, `export`, `code-only`, `none`. `monthly` is `null`
when no bill was read; never a guess.

Give each finding a stable `id` (vendor plus a short slug) so the next run can
match it and set `status` to `open`, `done` or `gone`.
