# App hosting and background jobs

Railway · Render · Netlify · Inngest · Trigger.dev
(Vercel, Fly.io and Cloudflare have their own playbooks)

billing model checked: 2026-12-07, each vendor's pricing page
checks run on a real account: no

## Railway
pricing: https://railway.com/pricing

- **Billed on:** a workspace plan fee that includes the same amount of usage,
  then CPU and memory per second, volumes per GB, egress per GB. Seats are
  included on the team plan.
- **Check:**
  - Services running all month that could sleep: preview environments,
    internal tools, staging.
  - Memory and CPU provisioned against used, per service.
  - Volumes attached to stopped services. Compute stops billing; the page
    does not say volumes do.
  - Egress between services over the public network instead of the private
    one.
  - Databases run as plain services with oversized limits.
- **Trap:** included usage resets each cycle and does not accumulate.

## Render
pricing: https://render.com/pricing

- **Billed on:** a workspace plan, plus a fixed monthly instance price **per
  service**, plus databases and key-value stores by size, disks per GB,
  bandwidth over the plan allowance, build minutes over the allowance, and
  fixed add-ons (dedicated IPs, private link).
- **Check:**
  - Count services. Each one has its own instance price whether it serves
    traffic or not. Suspended services still keep the workspace fee alive.
  - Instance type per service against load. The step between sizes is large.
  - Databases for staging and previews on production-size plans.
  - Preview environments that create a full copy of every service per pull
    request.
  - Dedicated IPs and the higher workspace tier: what needs them?
  - Build minutes: the faster build pipeline is priced several times higher
    per minute.

## Netlify
pricing: https://www.netlify.com/pricing/

- **Billed on:** credits. Production deploys, compute, bandwidth, web requests
  and AI inference all draw from one pool. Credit packs can auto-recharge.
- **Check:**
  - Deploys per month. Each production deploy costs credits, so a busy main
    branch or a CMS webhook that deploys on every edit adds up.
  - Is auto-recharge on, and how many packs were bought in the last three
    months?
  - Bandwidth from large assets that belong in object storage.

## Inngest
pricing: https://www.inngest.com/pricing

- **Billed on:** executions, where **every step counts**, not only every run;
  plus concurrency, events ingested, seats over the included number, trace
  data, and sandbox compute.
- **Check:**
  - Steps per run for the top functions. An agent loop or a function with
    many small `step.run` calls multiplies the bill. Merge steps that do not
    need separate retry.
  - Functions triggered by high-volume events that exit immediately. Filter
    at the trigger.
  - Cron functions on short intervals.
  - Concurrency purchased above observed peak.
  - Seats over the included count.

## Trigger.dev
pricing: https://trigger.dev/pricing

- **Billed on:** compute seconds by machine size, a small fee per run, and
  plan extras bought in blocks (concurrency, seats, schedules, preview
  branches, realtime connections).
- **Check:**
  - Machine size per task against what it needs. The default is small; find
    tasks pinned to large machines.
  - Short waits inside tasks. The page says waits over a few seconds are not
    billed and shorter ones are billed in full. Polling loops with short
    sleeps pay for the whole time.
  - Extras bought in blocks during a spike and never reduced.
  - Billing alerts configured? The page describes alerts, not a hard cap.

## Cross-vendor checks

- **A job runner and a host that both can run cron.** Pick one.
- **Preview environments** on every pull request, including bot pull
  requests, across host, database and job runner at once.
