# The default stack: where it costs more than it looks

Ask a coding agent to build a product today and it reaches for roughly the same
set of vendors: a front-end host, a hosted Postgres, an auth service, one email
API for product mail and another for marketing, product analytics, an error
tracker, a serverless cache, a job runner, a payments API, and one or more
model APIs. Each has a free tier, so the stack costs nothing on day one. This
page is about what happens after that.

Use it in the cross-layer pass, after the per-vendor audits. Billing models
below were read from vendor pricing pages on 2026-12-07; re-read the page
before relying on any of them.

## 1. Count the fixed floor first

Each paid plan is small. Together they are not. List every vendor's base fee
(the amount billed at zero usage) and sum it. A team often finds ten or more
floors, and that the sum is a large share of the bill while usage is small.

For each floor ask: **what was the one limit or feature that forced the
upgrade?** Typical answers:

| Forced upgrade | What usually triggered it |
|---|---|
| Host team plan | A second person needed to deploy |
| Database paid plan | Free projects pause after a week idle; or a second/third project |
| Auth paid plan | Removing vendor branding, MFA, or custom session length |
| Email paid plan | Daily send limit, or removing the vendor footer |
| Error tracker paid plan | A second user |
| Job runner paid plan | Free tier pauses execution at quota |
| Vector store paid plan | A monthly minimum, whatever the usage |
| Any enterprise tier | SSO, audit logs, or a compliance report |

If the trigger no longer applies (the second deployer left, the third project
is dead), the floor can go.

## 2. Overlaps the default stack builds in

Agents add vendors one request at a time and do not remove the last one.
Search the code for every SDK below and list which features of each are
actually called.

| Job | Commonly paid for in |
|---|---|
| Sending email | Auth vendor's built-in mail, a transactional API, a marketing tool that also includes transactional sends |
| Auth | The database vendor's auth and a dedicated auth vendor |
| Session replay | Product analytics, the error tracker, an observability tool |
| Web analytics | The host's analytics add-on and the product analytics tool |
| Feature flags | Product analytics and a dedicated flag vendor |
| Error tracking | A dedicated tracker and the analytics tool's error product |
| Cron and queues | The host's cron, the database's scheduler, a job runner |
| Key-value cache | The host's KV, a serverless Redis, the database itself |
| File storage | The database vendor's storage, an upload service, object storage |
| Vector search | A dedicated vector store and the Postgres extension already installed |
| Subscription billing | The payments API's billing product and the auth vendor's billing layer, each taking a percentage |
| Logs | The host's logs, a log drain to a vendor, the error tracker's logs product |

Each row is a finding of type `cancel` or `move` with a real trade-off:
consolidating means a migration. Size it before recommending it.

## 3. What each vendor counts, and what inflates it

Bills follow units. The same sign-up can be billed five times under five
different definitions.

| Unit | Who uses it | What inflates it |
|---|---|---|
| Active or retained user | Auth | Bot sign-ups, test accounts, B2B price list applied to consumers |
| Subscribed contact | Marketing email | Auto-subscribing every sign-up; never pruning the unengaged |
| Profile (high-water mark) | Lifecycle messaging | Identifying anonymous visitors |
| Tracked user, anonymous included | Data pipelines | Loading the tracker on logged-out marketing pages |
| Event | Analytics | Autocapture, server-side identified events, events fired in loops |
| Flag request | Flags | Evaluating over the network per request instead of locally |
| Service connection | Flags | Every replica, worker and preview environment |
| Recording | Replay | 100% sampling, bots, no minimum duration |
| Error / span | Error tracking | Sample rate 1.0, one noisy error, health checks |
| Step execution | Job runners | Many small steps, agent loops |
| Command | Serverless cache | Rate limiting on every request, polling, extra read regions |
| Compute-hour per project | Databases | Dead projects, scale-to-zero off, something keeping compute awake |
| Row or document read | Edge databases | Unindexed queries, listeners on big collections |
| Search request | Search | No debounce on type-ahead |
| Message segment | SMS | Long templates, emoji, retries |
| Credit | Scraping, media, hosting | One pool for several meters; a spike in one drains all |
| Seat by type | Design, AI tools | Auto-upgrade on edit; premium tier by default |
| Percentage of volume | Payments and billing layers | Stacked layers; currency conversion; add-on products |
| Idle GPU-second | Model hosting | Keep-alive, minimum workers, idle timeouts |

**Bot and test sign-ups are the cross-cutting cause.** One fake account can
count at the auth vendor, the email tool, the analytics tool and the data
pipeline in the same month. Check for sign-up protection before sizing
anything user-based.

## 4. Is there a ceiling?

For every usage-billed vendor, record which of these is true. "No ceiling" is
a `visibility` finding.

| Protection | Vendors where the pricing page describes it |
|---|---|
| Hard cap, on by default | Supabase (first paid plan) |
| Hard cap the customer can set | PostHog (per product), Upstash (budget), Axiom (spend limit), Sentry paid plans (max spend), Firecrawl (top-up limit), Modal (budget), GitHub Copilot (budget), Neon (per-project limits through the API) |
| Overage is opt-in | Resend, Turso |
| Free tier blocks instead of billing | Pinecone lower plans, Inngest free, Trigger.dev free, Railway free, Postmark free |
| Alerts only | Trigger.dev, Neon notifications, MongoDB Atlas |
| Not described on the pricing page | Clerk, Render, Railway paid, Twilio, Stripe, Datadog, most model-hosting vendors |

"Not described" means the page did not say. Check the vendor's settings before
writing the finding.

## 5. Growth cliffs

Places where the next unit of growth costs far more than the last. Flag any
the team is within about 20% of.

- **Tiered user pricing that rounds up.** Auth priced in fixed tiers bills
  the whole next tier when one user crosses the line.
- **Monthly minimums.** A plan that charges a floor regardless of use.
- **Per-project compute.** The second and third database project each add a
  full instance.
- **The enterprise step.** SSO, audit logs and compliance reports are held
  back to tiers priced several times higher, across auth, flags,
  observability, hosting and team tools at once. One enterprise customer's
  security questionnaire can trigger five upgrades. Sum them and compare with
  that customer's contract.
- **Per-connection SSO.** Each enterprise customer adds a monthly connection
  fee at the auth vendor.
- **Three-node defaults.** Production-grade database clusters bill for
  replicas; applying that default to staging triples a non-production cost.
- **Commitment against on-demand.** Observability on-demand rates above a
  commitment are far higher than the committed rate.

## 6. Free tiers with a catch

Not waste, but worth knowing before recommending a downgrade to free:

- Projects that pause after a period of inactivity.
- Log and data retention measured in days.
- One seat only.
- Vendor branding on emails or sign-in pages.
- Daily, not only monthly, send limits.
- Execution that pauses at quota instead of billing.

## 7. What to recommend, in order

1. Delete what is dead: projects, branches, connections, numbers, seats.
2. Set a ceiling on every usage-billed vendor that offers one.
3. Fix the unit inflators in config: sampling, identified events, sign-up
   protection, scale-to-zero, debounce.
4. Remove overlaps where one side is barely used.
5. Only then weigh migrations. Moving auth or a database to save a plan fee
   rarely pays back; say so when it does not.
