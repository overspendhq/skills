# Costs that live in code

Run this pass after the per-vendor audits. Each pattern lists what it looks like
on the bill, where to look in the code, and how to size it.

## Holding a paid resource while idle

- **On the bill:** compute or GPU hours far above the hours of real work.
- **In the code:** idle timeouts, keep-alive loops, seat or lease holds, pool
  minimums, warmers. Search for `IDLE`, `KEEP_ALIVE`, `TTL`, `min_`, `floor`,
  `warm`, `headroom`, `reserve`.
- **Size it:** busy time against held time, from job logs or analytics events.
  Example from a real audit: a worker used 3 to 5 seconds of GPU per job and
  held its seat for 10 minutes afterwards, which made it 64% of all
  session-hours on the fleet.

## Capacity set aside per workload

- **On the bill:** several small pools, each mostly empty.
- **In the code:** machines or pods reserved for one caller, separate queues
  that could share workers.
- **Size it:** peak and p95 concurrency per pool against pool size. If the sum
  of the p95s is well under the total, one shared pool is smaller.

## Scaling that is switched off or floored

- **In the code:** an autoscale flag that defaults to off, a minimum that never
  reaches zero, no schedule for nights and weekends.
- **Size it:** hours per week with zero demand, times the floor.

## Paying the premium tier for work that can wait

- **In the code:** batch, bake, render, index or backfill jobs running on
  on-demand or interactive-tier capacity. Offer or instance selection that
  ranks price last.
- **Size it:** hours of non-interactive work times the gap between on-demand
  and spot or interruptible prices, read from the vendor today.

## Work that runs when nothing changed

- **On the bill:** build minutes, CI minutes, function invocations.
- **In the code:** builds on every push in a monorepo with no path filter, CI
  with no `concurrency` cancel, cron jobs on a fixed short interval, polling
  where a webhook exists.
- **Size it:** runs per month times average duration, and the share of runs
  whose inputs did not change.

## Calls that multiply

- **On the bill:** API usage, LLM tokens, database reads, egress.
- **In the code:** N+1 queries, retries with no cap or backoff, fetches with no
  cache, the same prompt prefix sent uncached on every call, a large model used
  for a classification a small one handles, middleware that runs on static
  assets.
- **Size it:** calls per user action, from logs or tracing.

## Telemetry at a paid volume

- **On the bill:** logs, events, session replays, traces, error tracking.
- **In the code:** debug logging in production, 100% sampling, autocapture on
  everything, replays recorded for anonymous bot traffic.
- **Size it:** volume by source, then ask which of it anyone has read.

## Storage that only grows

- **On the bill:** volumes, buckets, snapshots, artifacts, container images.
- **In the code:** no lifecycle rule, no retention setting, uploads never
  deleted, volume sizes in the live system that differ from the config file.
- **Size it:** used against provisioned, and age of the oldest data against how
  far back anyone reads.

## Cost that nobody can see

- **In the code:** a cost gauge or usage event that is emitted but lands in no
  dashboard; no budget alert; no spend cap on a usage-billed vendor.
- This is a `visibility` finding. It has no saving attached and it is usually
  why the other findings existed long enough to be found.
