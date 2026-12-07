# Errors, logs, metrics and traces

Sentry · Datadog · Axiom · Better Stack · Grafana Cloud · Honeycomb

billing model checked: 2026-12-07, each vendor's pricing page (Datadog's page
was read in part)
checks run on a real account: no

Observability is where a team most often pays for data nobody reads. For every
large line, ask who looked at it last and what decision it informed.

## Sentry
pricing: https://sentry.io/pricing/

- **Billed on:** a plan with included quotas, then usage by category: errors,
  spans, replays, logs and metrics by GB, attachments, profiling hours,
  monitors. An AI debugging product is priced separately.
- **Check:**
  - Sample rates in the SDK init (`tracesSampleRate`, replay sample rates).
    A value of 1.0 in production is the usual finding.
  - Top issues by event count. One noisy error can be most of the quota. Use
    inbound filters, `ignoreErrors` and per-issue rate limits.
  - Spans from health checks and static asset requests.
  - Profiling left on after a one-off investigation.
  - Is a maximum spend threshold set? Paid plans offer one; the free plan
    does not.
  - Projects for apps that no longer deploy.
- **Trap:** the page announces a pricing change for the AI product. Read the
  current page before quoting anything about it.

## Datadog
pricing: https://www.datadoghq.com/pricing/

- **Billed on:** many separate products. The main ones: infrastructure per
  host; APM per host; logs per GB **ingested** and again per million events
  **indexed**; custom metrics; synthetic test runs; user sessions and replays;
  per-seat incident tools; per-committer CI products. Annual commitment and
  on-demand prices differ widely for the same unit.
- **Check:**
  - On-demand usage above the commitment. The page states logs over
    commitment bill at a premium and are not rate-limited.
  - Logs indexed that nobody searches. Use exclusion filters, shorter
    retention, or the cheaper storage tier for logs kept for compliance.
  - Log-based metrics count as custom metrics.
  - Custom metrics with high-cardinality tags (user id, request id, URL).
  - Hosts: short-lived autoscaled instances and CI runners with the agent
    installed. APM enabled on every host when a few services matter.
  - Seat products where billing follows the highest number assigned at one
    time in the period.
  - Synthetic tests running every minute from many locations.
  - Products enabled in a trial and never switched off.
- **Trap:** this bill is negotiated. A renewal inside 90 days is a
  `renegotiate` finding with the usage numbers above as the basis.

## Axiom
pricing: https://axiom.co/pricing

- **Billed on:** data loaded by GB, query compute by GB-hours, storage by
  compressed GB in access tiers, a platform fee, and fixed monthly add-ons
  (SSO, directory sync, RBAC, audit logs).
- **Check:** query compute from dashboards that auto-refresh and from agents
  or scheduled queries; storage that could sit in a colder tier; add-ons in
  use; whether a spend limit is set (at the limit, usage pauses).

## Better Stack
pricing: https://betterstack.com/pricing

- **Billed on:** responder seats, monitors and heartbeats in blocks, status
  pages and their add-ons, logs and traces by GB ingested and by GB retained,
  metrics retained, exceptions, replays.
- **Check:** monitors for services that no longer exist; heartbeat blocks
  mostly unused; status-page add-ons (several are priced per page per month
  at the level of a small plan); responder seats for people not on call;
  retention length.

## Grafana Cloud
pricing: https://grafana.com/pricing/

- **Billed on:** active metric series, logs/traces/profiles by GB, host and
  container hours for the packaged observability products, active users for
  dashboards, incident tools and the AI assistant, test executions.
- **Check:** active series count and the labels that drive it; per-active-user
  products where many people log in once a month; packaged products where
  telemetry is billed on top of the host-hour price.

## Honeycomb
pricing: https://www.honeycomb.io/pricing

- **Billed on:** events per month, in plan steps. Seats are unlimited.
- **Check:** events from health checks and high-volume low-value spans;
  sampling at the collector; which plan step real volume needs.

## Cross-vendor checks

- **Two or three tools ingesting the same telemetry.** An error tracker, a
  log platform and the host's own logs. Decide which one the team opens
  during an incident.
- **Debug-level logging in production.** Read the logger config.
- **Log drains** from the host to a vendor nobody opens. The host may charge
  for the drain too.
- **Retention** longer than anyone looks back.
