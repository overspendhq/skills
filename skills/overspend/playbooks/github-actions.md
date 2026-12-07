# GitHub (Actions, seats, storage)

verified: unverified (written from documentation; confirm commands against current docs)
pricing: https://github.com/pricing and https://docs.github.com/en/billing

## Get the data

- **Bill:** org → Settings → Billing and licensing → Usage. The billing usage
  REST endpoints need an admin token; try `gh api` and fall back to asking for
  a usage export.
- **Config:** `gh run list --limit 200 --json workflowName,conclusion,createdAt,updatedAt,event`
  per repo, `gh workflow list`, org members and Copilot seats (org settings).
- **Code:** `.github/workflows/*.yml`.

## Checks

### Runner type
macOS, Windows and larger runners bill at a multiple of Linux. Find jobs on
them that do not need to be: lint, unit tests, docs.

### Runs that should have been cancelled or skipped
- No `concurrency` group with `cancel-in-progress` on pull request workflows.
- Both `push` and `pull_request` triggers firing for the same commit.
- No `paths` filter in a monorepo.
- Bot pull requests running the full matrix.

### Matrix and duration
Largest workflows by minutes per month (runs × duration). Matrix entries nobody
needs, missing dependency caches, sequential steps that could be one job.

### Scheduled workflows
`schedule:` triggers in repos with no recent commits, or on short intervals.

### Storage
Artifact `retention-days` left at the default, large artifacts uploaded on
every run, old packages and container images, Git LFS.

### Seats
Members with no activity in 90 days; Copilot seats with no recent use (the org
Copilot settings page shows last activity).

- Trade-off: removing a member removes access to private repos and may drop
  their forks.

## Traps

- Public repos get free standard runners; do not count them.
- Moving builds from a host (for example Vercel) into Actions shifts cost here.
  Count both sides.
