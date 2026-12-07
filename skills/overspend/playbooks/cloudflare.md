# Cloudflare

verified: unverified (written from documentation; confirm commands against current docs)
pricing: https://www.cloudflare.com/plans/ and https://developers.cloudflare.com/workers/platform/pricing/

## Get the data

- **Bill:** dashboard → Manage Account → Billing. Subscriptions are per zone
  and per account; list both.
- **Config:** `wrangler whoami`, then list Workers, Pages projects, R2 buckets,
  KV namespaces, D1 databases, Queues and Durable Objects with `wrangler`. Zone
  plans and add-ons from the dashboard or API.
- **Code:** `wrangler.toml` / `wrangler.jsonc`, Worker source.

## Checks

### Zone plans
Paid plans (Pro, Business) on zones that are parked, redirected or low
traffic. Find which paid feature each zone actually uses.

### Add-ons
Argo, Load Balancing, Images, Stream, advanced certificates, Access seats,
rate limiting. For each: is it configured, and is traffic flowing through it?

### Workers
- Requests and CPU time by Worker. Workers on routes that match static assets.
- Durable Objects kept awake by timers or open sockets.
- KV writes and list operations in hot paths.

### R2 and storage
Buckets with no lifecycle rule; storage class; operations count from
list-heavy code. Egress is free, so R2 is often the destination for media
moved off other hosts.

### Access and seats
Zero Trust seats against active users.

### Registrar
Domains on auto-renew that nothing points at.

## Traps

- A zone on a paid plan may hold it for one rule type (for example WAF rules
  or page rule count). Check before recommending a downgrade.
