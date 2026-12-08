# Rented GPU fleets (marketplaces and per-hour GPU clouds)

verified: 2026-10-30 on an 11-pod fleet on a GPU marketplace, run by a custom orchestrator
pricing: read live offers from the vendor's API or CLI on the day

For teams that rent GPUs by the hour and run their own scheduler. Almost every
saving here is in the scheduler's code, not the vendor's dashboard.

## Get the data

- **Bill:** vendor billing page or API; the orchestrator's own cost gauge if it
  has one.
- **Config:** the vendor CLI's instance list (check it is logged in to the
  account that owns the fleet; credentials often live only in the
  orchestrator's secrets), plus the orchestrator's settings: fleet size, floor,
  headroom, pools, autoscale mode.
- **Demand:** session or job events from analytics or logs: start, end,
  workload type. You need these to compute concurrency.
- **Code:** the orchestrator and every worker that takes a seat.

## Checks

### Utilisation
Compute from 30 days of session events:

- total session-hours against total pod-hours
- peak concurrency and p95 concurrency against fleet size

Real example: 269 session-hours in a month on 11 pods, peak concurrency 6 and
p95 of 3 or less, which is 3 to 4% utilisation.

### Who holds seats, and for how long
Break session-hours down by workload. Then, for the biggest holder, compare
real GPU time per job with seat-held time. Look for an idle timeout in the
worker. Real example: 3 to 5 seconds of GPU per job, seat held 10 minutes, 64%
of all session-hours.

- Fix is a code change: release sooner, or batch jobs through a shared seat.
- Trade-off: the next job after release pays a warm-up.

### Reserved pools
Pods set aside for one workload. Sum of per-pool p95 against total fleet.

### Floor, autoscale, schedule
Is autoscale on by default? What is the minimum? Can the fleet reach zero
overnight? Is there a schedule that follows the demand curve?

- Trade-off: first user after a scale-down waits for a pod. Size the wait from
  real boot times.

### Price tier
Interactive work needs on-demand. Rendering, baking, training and backfills
usually do not. Compare the on-demand price paid with interruptible offers for
the same card today, and check how offers are ranked in the code (reliability
first with price last is common and expensive).

- Trade-off: interrupted jobs need to resume or retry.

### Supporting machines
The orchestrator, batch workers and build boxes around the fleet, often on a
different vendor and oversized. Audit them under that vendor's playbook.

### Visibility
Does an hourly-cost gauge exist, and does it land anywhere a person looks?
Real example: the orchestrator emitted a fleet cost snapshot that reached no
analytics project.

## Traps

- Re-run the concurrency query on the day. Utilisation moves with launches.
- Low utilisation is partly the price of instant start. State the wait time
  each option buys, and let the user choose.
