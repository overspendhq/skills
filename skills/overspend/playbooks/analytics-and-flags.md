# Product analytics, data pipelines and feature flags

PostHog · Mixpanel · Amplitude · Segment · Statsig · LaunchDarkly

billing model checked: 2026-12-07, each vendor's pricing page
checks run on a real account: no

Bills here follow event volume, and event volume follows defaults: autocapture,
100% session recording, identify calls on every page. Most findings are a
config line. Before sizing anything, check for **two tools doing one job**.

## PostHog
pricing: https://posthog.com/pricing

- **Billed on:** each product separately, each with its own free allowance:
  analytics events, session recordings, feature flag requests, exceptions,
  survey responses, warehouse rows, logs by GB, LLM observability events, AI
  credits. No seat charge. Identified events carry an add-on price on top of
  the event price.
- **Check:**
  - **Identified against anonymous events.** An identified event costs
    several times an anonymous one. Web and mobile SDKs default to
    identified-only profiles; **backend SDKs and the API send identified
    events by default.** Find server-side capture calls for users who do not
    need a profile and set them not to process one.
  - Session recording sampling and minimum duration. Recording every session,
    including bots and bounces.
  - Feature flag requests. Every evaluation is a request. Server code that
    calls the flag API per request instead of evaluating locally; clients that
    reload flags on every navigation.
  - Autocapture on pages where nobody uses the data; noisy custom events
    fired in loops or on scroll.
  - Exceptions: one error thrown in a loop. Check for rate limiting.
  - Per-product billing limits. Are they set? At the limit the product stops
    ingesting, which is the trade-off to state.
  - Paid platform packages and what feature holds the team on them.
- **Get the data:** organisation billing page for usage by product; an events
  breakdown by event name and by library shows which SDK sends what.
- **Trap:** events dropped by a transformation are free, so filtering at
  ingestion is a valid fix when the SDK cannot be changed quickly.

## Mixpanel
pricing: https://mixpanel.com/pricing/

- **Billed on:** events per month, in volume tiers; add-ons for session
  replay volume, experiment users, group analytics, data pipelines. Seats are
  unlimited.
- **Check:** top events by volume and whether each appears in any saved
  report; monthly against yearly billing, which differ a lot at the same
  volume; add-ons enabled and unused; eligibility for the startup programme.

## Amplitude
pricing: https://amplitude.com/pricing

- **Billed on:** events or monthly tracked users depending on plan; session
  replays; add-on packages priced as a percentage of the platform plan.
- **Check:** which unit the contract uses; anonymous traffic inflating tracked
  users; add-on packages; contract renewal date.

## Segment (Twilio)
pricing: https://www.twilio.com/en-us/products/connections/pricing

- **Billed on:** monthly tracked users, **identified or anonymous**, with
  overage per thousand.
- **Check:**
  - Anonymous visitors and bots counted as tracked users. Is tracking loaded
    on marketing pages for logged-out traffic?
  - How many destinations are live. With one or two, sending direct from the
    code may remove the vendor.
  - Sources that still receive events from retired apps.
- **Trap:** the vendor's own page says going over is common. Check overage on
  the last three invoices.

## Statsig
pricing: https://www.statsig.com/pricing

- **Billed on:** metered events (exposures, log events, metrics, trace
  spans) against a shared allowance. Flag checks are free. Each extra
  dimension on a log event counts as another event. The paid plan covers one
  project.
- **Check:** log events with many dimensions; experiments left running at
  partial rollout, which keep generating billable exposures; several projects
  each on their own paid subscription.

## LaunchDarkly
pricing: https://launchdarkly.com/pricing

- **Billed on:** service connections (one server SDK connected to one
  environment, averaged over the month; every replica, worker and non-prod
  environment counts), client-side monthly active users, plus observability
  units. Seats and flags are free.
- **Check:**
  - Service connection count against what you would expect. Autoscaled
    replicas, preview environments and CI all connect.
  - Client-side users: anonymous visitors each counted as a new user because
    no stable key is set.
  - Monthly against yearly usage rates.
  - Features that force the enterprise tier. Which one is the team there for?

## Cross-vendor checks

- **Overlap.** Session replay sold by the analytics tool, the error tracker
  and the observability tool at once. Flags from two vendors. Web analytics
  from the host and from the analytics tool. Search the code for every SDK
  and list which features of each are in use.
- **Bots and internal traffic.** Filter before ingestion, not in reports.
- **Dev and staging** sending to the production project.
