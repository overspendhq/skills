# Vercel

verified: 2026-10-30 on a Pro team, 9 paid seats, about $390/month
pricing: https://vercel.com/pricing

On a small Pro team the bill is usually seats and add-ons, not usage. In the
audit this playbook came from, seats and add-ons were about 92% of the bill and
usage about $35.

## Get the data

- **Bill:** `vercel usage --scope <team> --group-by project --json` for usage
  by project. Seats and add-ons show on the invoice (dashboard → Settings →
  Billing → Invoices); ask the user for the latest one if you cannot read it.
- **Config:** team members and roles (dashboard → Settings → Members, or the
  REST API's team members endpoint), `vercel project ls`, each project's
  settings, `vercel.json`.
- **Code:** `vercel.json`, `next.config.*`, `middleware.*`, imports of
  `@vercel/analytics` and `@vercel/speed-insights`, `.github/workflows/`.

## Checks

### Seats
List paid seats. For each, find the last deploy or commit that triggered one
(`git log` authors over 90 days, deployment list by creator). People who only
look at previews and logs can be Viewers, which are free on Pro.

- Trade-off: a Viewer cannot deploy or change settings. Check that pushes from
  that person's Git account still build under your team's Git settings before
  you move them.
- Bots and service accounts often hold a seat. Check whether a token on another
  seat would do.

### Add-ons
Read every add-on line on the invoice and test each one:

- **Concurrent builds.** Pull 30 days of deployments with start and end times
  and compute how many hours builds overlapped. If overlap is a few hours a
  month and builds are short, extra concurrency buys little.
  Trade-off: builds queue during those hours.
- **Speed Insights / Web Analytics.** Is the package imported in the project
  that is billed? Has anyone opened the dashboard? Is the same data already in
  another analytics tool?
- **Preview deployment suffix (custom preview domain).** Search the code for
  the domain before touching it. See Traps.
- **SSO, password protection, advanced deployment protection.** Find what
  relies on it first.

### Build minutes
- Builds that run on every push in a monorepo with no Ignored Build Step or
  path filter.
- Builds can move to GitHub Actions: `vercel build` in CI, then
  `vercel deploy --prebuilt`. Trade-off: you own the CI config and lose Vercel's
  build cache unless you set up your own; preview comments need wiring.
- Preview deployments for branches nobody opens (dependency bots).

### Functions and edge
- Middleware with no `matcher`, running on every static asset and image.
- Long function durations: slow upstream calls awaited in a function, no
  streaming, generous `maxDuration`.
- Cron jobs in `vercel.json` on short intervals.

### Bandwidth, images, caching
- Large media served from the deployment instead of object storage or a CDN
  bucket.
- Image optimisation on images that are already sized, or many `sizes`
  variants.
- Pages rendered per request that could be static or revalidated on a timer.

### Projects
Projects with no production traffic and no deploys in 90 days. Each still costs
attention, and sometimes add-ons.

### Visibility
Is spend management switched on with an alert threshold? Who gets the email?

## Traps

- **A paid preview domain can be load-bearing.** Auth redirect allowlists and
  origin checks often trust "our preview domain" as team-only. The free
  `*-<team>.vercel.app` pattern can be claimed by anyone with a project name, so
  moving trust to it opens a hole. This one usually goes in "Kept on purpose".
- The API's role name for a free viewer on Pro is `VIEWER_FOR_PLUS`. `VIEWER`
  is rejected.
- Seat changes bill pro-rata. Tell the user to confirm the seat count on the
  next invoice.
