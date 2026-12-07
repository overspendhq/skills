# Databases, caches, vector stores and search

Supabase · Neon · PlanetScale · Turso · Convex · MongoDB Atlas · Firebase ·
Upstash · Pinecone · Algolia

billing model checked: 2026-12-07, each vendor's pricing page
checks run on a real account: no

Two questions cover most of the waste in this category: **what is running that
nobody uses** (old projects, branches, replicas, staging copies), and **what
never scales down** (always-on compute, storage that only grows).

## Supabase
pricing: https://supabase.com/pricing

- **Billed on:** an organisation plan, plus compute **per project** billed
  hourly, plus disk, egress, monthly active users, file storage, edge function
  invocations, realtime connections and messages, log ingestion, branches by
  the hour, and add-ons (point-in-time recovery, custom domain, log drains,
  phone MFA).
- **Check:**
  - List every project in the organisation. Paid projects never pause, so each
    one bills compute all month. Old prototypes, staging copies and "v2"
    projects are the first finding. The plan's compute credit covers one small
    instance only.
  - Compute size per project against CPU and memory use over 30 days.
  - Point-in-time recovery on non-production projects.
  - Preview branches left open; they bill by the hour.
  - Egress: large selects with no column list or pagination, files served
    without the CDN, realtime subscriptions on busy tables.
  - Disk size that auto-grew and never came back.
  - Is the spend cap on? It is on by default on the first paid plan; find out
    who turned it off and why.
- **Get the data:** dashboard → Organization → Usage and Billing;
  `supabase projects list`. Code: `supabase/` directory and client imports.
- **Trap:** pausing a project is only available on the free plan. On a paid
  organisation the choices are delete, or back up and delete.

## Neon
pricing: https://neon.com/pricing

- **Billed on:** compute-unit hours while compute is running, storage, history
  retained for instant restore, extra branches by the month, egress per
  project, snapshots. Read replicas are separate computes.
- **Check:**
  - Scale-to-zero disabled on databases that are not production. This turns
    usage pricing into an always-on bill.
  - Something keeping compute awake: a health check, a cron, a pooled
    connection held open by a long-running server.
  - Autoscaling maximum set far above observed peak.
  - Branch count over the included number; CI that creates branches and never
    deletes them.
  - History window length. Storage for restore history bills per GB.
  - Storage bills while compute is suspended, so a dormant large database is
    not free.
- **Trap:** spending notifications alert and do not stop usage. A hard stop
  needs per-project consumption limits set through the API.

## PlanetScale
pricing: https://planetscale.com/pricing

- **Billed on:** cluster size per month, with storage, backups, egress,
  connection pooler and extra replicas billed on top.
- **Check:**
  - High-availability clusters are three nodes. Non-production databases on HA
    pay for two replicas they do not need.
  - Cluster size against load.
  - Development branches kept as full clusters.
  - Processor architecture: the page lists a cheaper option for the same size
    on some tiers.
- **Trap:** the cluster price is the cluster only. Read the invoice for the
  lines on top.

## Turso
pricing: https://turso.tech/pricing

- **Billed on:** rows read, rows written, storage and sync volume, over plan
  allowances. Idle databases cost only storage.
- **Check:** rows read is the line that surprises. A query with no index scans
  the table and bills every row. Find full scans on hot paths. Check whether
  overages are enabled.

## Convex
pricing: https://www.convex.dev/pricing

- **Billed on:** **per developer** on the paid plan, plus function calls,
  action compute, database storage and I/O, file storage, search, egress.
- **Check:** developer seats against people who deployed in 90 days; function
  call volume from polling clients or subscriptions that re-run on every
  write; action compute from long external calls.

## MongoDB Atlas
pricing: https://www.mongodb.com/pricing

- **Billed on:** dedicated cluster instance-hours (always on), storage,
  backups, data transfer out and across regions, and separately priced
  products (search nodes, stream processing, federation, archive).
- **Check:**
  - Dev and test clusters running nights and weekends. Dedicated clusters can
    be paused; the vendor's own page recommends it.
  - Tier against load; auto-scaling that scaled up and stayed.
  - Continuous backup on non-production clusters.
  - Cross-region and cross-cloud transfer between the app and the cluster.
  - Old data that could move to the archive tier.

## Firebase
pricing: https://firebase.google.com/pricing

- **Billed on:** per document read, write and delete; stored data; egress;
  function invocations and compute; hosting transfer; auth users; phone auth
  per SMS; and newer per-request charges on some products.
- **Check:**
  - Document reads. Listeners on large collections, queries with no limit,
    and screens that re-read on every render are the usual cause.
  - Realtime database download volume.
  - Phone auth SMS volume.
  - Remote config request volume, which the page shows as newly billed.
  - No budget alert on the linked cloud billing account.
- **Trap:** much of the pricing defers to the parent cloud's price list. Read
  the cloud billing export, not the Firebase console alone.

## Upstash
pricing: https://upstash.com/pricing/redis

- **Billed on:** per command on pay-as-you-go, or a fixed plan by data size.
  Storage counts on every replica. Read regions multiply write commands.
  Per-database production add-on. Small fee per database beyond an included
  count.
- **Check:**
  - Command volume by caller. Rate limiters and session checks that run on
    every request including static assets; polling loops; queues implemented
    with blocking reads.
  - Read regions the traffic does not use. Each one doubles the cost of a
    write.
  - The production add-on on databases that are not production.
  - A fixed plan whose data size is far above use, or pay-as-you-go volume
    high enough that a fixed plan is cheaper.
  - Is a monthly budget set?
- **Trap:** fixed plans can auto-upgrade to the next tier when a limit is hit.
  Check whether that setting is on.

## Pinecone
pricing: https://www.pinecone.io/pricing/

- **Billed on:** storage, read units (which scale with the size of the
  namespace searched), write units (which scale with request size), egress,
  backups. Paid plans above the flat tier carry a **monthly minimum**.
- **Check:**
  - Usage below the plan's monthly minimum. The team is paying the floor.
    Would the flat tier or the vector extension of the database they already
    run be enough?
  - One large namespace searched per query, where splitting by tenant would
    cut read units.
  - Re-embedding or upserting unchanged records on every sync. Retried writes
    bill again.
  - Indexes for experiments that ended.

## Algolia
pricing: https://www.algolia.com/pricing

- **Billed on:** search requests and records, over included amounts. Each
  keystroke of search-as-you-type is a request. Replicas for alternate sort
  orders add copies to the record count.
- **Check:**
  - No debounce on the search box. Read the front-end code.
  - Replica indices for sort orders nobody uses.
  - Records for content that is deleted or unpublished at the source.
  - The plan tier that prices requests higher for AI features: are those
    features on?
