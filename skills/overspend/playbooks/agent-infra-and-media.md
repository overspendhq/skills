# Agent infrastructure, build acceleration and media

Browserbase · E2B · Firecrawl · Depot · Mux · Cloudinary · UploadThing

billing model checked: 2026-12-07, each vendor's pricing page
checks run on a real account: no

## Browserbase
pricing: https://www.browserbase.com/pricing

- **Billed on:** browser hours (by the millisecond, by browser size), proxy
  data per GB, search and fetch calls, agent runs and model tokens.
- **Check:** sessions not closed when the task ends (look for missing cleanup
  in error paths); proxy use on sites that do not need it; larger browser
  sizes by default; plan allowance against use.

## E2B
pricing: https://e2b.dev/pricing

- **Billed on:** provisioned vCPU and memory per second while a sandbox is
  running, plus a plan fee and concurrency add-ons.
- **Check:** sandboxes left running until the session limit instead of being
  killed; template sizes (the desktop template is several times the base);
  concurrency add-on above observed peak.

## Firecrawl
pricing: https://www.firecrawl.dev/pricing

- **Billed on:** credits. A page is one credit; structured extraction adds
  several per page; search and browser minutes cost more. Credits do not roll
  over on most plans. Pay-as-you-go tops up in increments to a monthly limit
  the customer sets.
- **Check:** re-crawling unchanged pages with no cache; extraction formats
  requested and unused; error pages that still cost a credit; the monthly
  top-up limit (blank means no limit); plan credits unused each month.

## Depot
pricing: https://depot.dev/pricing

- **Billed on:** build minutes, CI runner minutes, sandbox seconds per vCPU,
  cache storage per GB.
- **Check:** cache storage growth with no retention; builder size against
  build time saved; whether minutes moved here were removed from the CI
  vendor's bill.

## Mux
pricing: https://www.mux.com/pricing

- **Billed on:** minutes encoded, minutes **stored per month, cumulative**,
  minutes delivered, and AI jobs in units.
- **Check:** stored assets nobody plays. Storage grows every month until
  something deletes. Look for a lifecycle rule in the code. Check quality
  tier per asset and AI jobs run on every upload by default.

## Cloudinary
pricing: https://cloudinary.com/pricing

- **Billed on:** one credit pool covering transformations, storage and
  bandwidth, in plan steps.
- **Check:** which of the three is using the credits (the dashboard shows the
  split); derived images generated for every size variant; originals stored
  that are never served; whether a spike in one area forced the plan step.

## UploadThing
pricing: https://uploadthing.com/pricing

- **Billed on:** storage by plan step, then per GB.
- **Check:** files never deleted when the owning record is; whether object
  storage the team already pays for covers the same job.
