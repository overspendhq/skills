# Fly.io

verified: 2026-10-30 on an org with about ten apps, GPU work held elsewhere
pricing: https://fly.io/docs/about/pricing/

## Get the data

- **Bill:** dashboard → Billing for invoices. Ask the user for the latest if
  you cannot read it.
- **Config (all read-only):**
  - `fly apps list`
  - `fly machines list -a <app>`: size, state, region
  - `fly scale show -a <app>`
  - `fly volumes list -a <app>`: size, attached or not
  - `fly ips list -a <app>`
  - `fly status -a <app>`, `fly releases -a <app>` for last deploy
- **Code:** each app's `fly.toml` and Dockerfile.

Check which org the CLI is logged in to first (`fly orgs list`). A login on the
wrong account shows an empty or partial list and reads as "nothing to cut".

## Checks

### Live config against fly.toml
Compare what is running with what the repo says. Volumes and machine sizes get
changed by hand and never written back. Real examples: a volume at 150 GB where
`fly.toml` said 1 GB; a 500 GB volume where the docs said 100 GB.

### Machines that never stop
For each app: is `auto_stop_machines` set, and what is `min_machines_running`?
An internal tool, agent or batch worker that is `started` all day with a few
requests an hour is the common case.

- Trade-off: a cold start on the first request after idle. Not suitable for
  anything holding long-lived connections or in-memory state.

### Oversized machines
`performance-*` sizes and large memory on apps whose metrics show low CPU and
memory use. Read 30 days from the app's metrics before recommending a size.

- Trade-off: less headroom for spikes. Name the peak you saw.

### Volumes
- Provisioned size against used. Reading used space needs a shell on the
  machine; if you do not have that, mark the finding unmeasured and give the
  user the `df -h` command to run.
- Unattached volumes and old snapshots.
- Volumes cannot shrink in place. The saving needs a new smaller volume and a
  copy, so this is a project, not a toggle.

### Dedicated IPv4
An app with a dedicated IPv4 and no public service, or one that only needs
outbound traffic. Check DNS records that point at the address before
recommending release, and list the records that would dangle.

### Dead apps
No deploy in 90 days and no traffic. Confirm with the owner; some are cron-like
workers that are meant to be quiet.

### Regions and replicas
More regions or machines than the traffic pattern needs.

## Traps

- A machine in `stopped` state still bills for its volume and root filesystem.
- A quiet app can be a scheduler doing one important thing a day. Read its
  entrypoint before calling it dead.
- Production shell access may be refused to an agent. That is correct; hand the
  command to the user.
