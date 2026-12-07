# overspend

An agent skill that audits what your engineering team spends and tells you what
can come out of it.

It reads three things together: the bill, the live configuration, and your
code. That is how it finds the charge nobody can explain, the machine sized for
a launch two years ago, and the one constant in a worker that keeps a GPU busy
doing nothing.

Every finding comes with the saving per month, the evidence, the trade-off, and
the exact step to take. The skill is read-only. It never changes a plan, removes
a seat or cancels anything.

## What it covers

About 70 vendors, in three states of confidence. The full list with the
status of each is in
[playbooks/INDEX.md](skills/overspend/playbooks/INDEX.md).

| Area | Vendors |
|---|---|
| Hosting | Vercel, Fly.io, Cloudflare, Railway, Render, Netlify |
| Databases and search | Supabase, Neon, PlanetScale, Turso, Convex, MongoDB Atlas, Firebase, Upstash, Pinecone, Algolia |
| Auth | Clerk, Auth0, WorkOS |
| Email, SMS, messaging | Resend, Loops, Postmark, SendGrid, Customer.io, Twilio, Intercom |
| Analytics and flags | PostHog, Mixpanel, Amplitude, Segment, Statsig, LaunchDarkly |
| Errors, logs, traces | Sentry, Datadog, Axiom, Better Stack, Grafana Cloud, Honeycomb |
| Jobs and CI | Inngest, Trigger.dev, GitHub Actions, Depot |
| Models and GPUs | Anthropic, OpenAI, OpenRouter, Gemini, Bedrock, Together, Fireworks, xAI, Replicate, fal, Modal, RunPod, ElevenLabs, rented GPU fleets |
| Agent infrastructure and media | Browserbase, E2B, Firecrawl, Mux, Cloudinary, UploadThing |
| Payments | Stripe |
| Team tools | AI coding and assistant seats, Linear, Figma, Slack, Notion, any per-seat tool |

- **Run on a real account:** Vercel, Fly.io, rented GPU fleets, and the seat
  checks.
- **Pricing checked:** most of the rest. The billing model was read from each
  vendor's pricing page on 2026-12-07; the checks have not yet been run on a
  real account.
- **Docs only:** GitHub Actions, Cloudflare.

Not yet covered: AWS beyond Bedrock, Google Cloud, Azure. Any vendor not listed is audited
with the general checklist in `playbooks/_template.md`.

After the per-vendor pass the skill looks at the stack as a whole
([default-stack.md](skills/overspend/references/default-stack.md)): the sum of
the plan fees, the same job paid for at two or three vendors, what inflates
each vendor's billing unit, and which usage-billed vendors have no ceiling
set. Then it looks for costs caused by code
([code-patterns.md](skills/overspend/references/code-patterns.md)): idle
holds, builds that run when nothing changed, calls that multiply, telemetry
nobody reads.

## Install

```bash
npx skills add overspendhq/skills
```

Or clone the repo and copy `skills/overspend` into your agent's skills folder
(for Claude Code, `~/.claude/skills/`).

Then, in the repo you want audited, ask: "audit our costs".

## What you need

- The repo checked out.
- Whichever vendor CLIs you already use, logged in (`vercel`, `fly`, `gh`,
  `wrangler`). The skill uses read commands only.
- A card or expense export for the last three months, if you want it to find
  subscriptions that leave no trace in the code.

Everything runs on your machine, in your own agent session. Nothing is sent
anywhere.

## What you get

- `overspend/REPORT.md`: spend by vendor, findings grouped into Do now, Decide
  and Project, a list of charges kept on purpose with the reason, and what the
  audit could not see.
- `overspend/summary.json`: the same findings with no names or secrets. Run the
  audit again next month and the report opens with what changed.

## Contributing a playbook

Copy `playbooks/_template.md`, fill it in from an audit you ran, and set the
`verified` line to the date and the kind of account. Checks written from
documentation alone stay marked unverified. Prices do not go in playbooks; the
skill reads them from the invoice or the vendor's pricing page on the day.

## Site

The landing page lives in `site/` and deploys to Vercel on every push to `main`.

- **Words:** edit [site/copy.json](site/copy.json). Every string on the page is
  in that file. `**bold**` works; `{count}` is the provider count.
- **Providers and logos:** the lists at the top of `site/build.mjs`.
- **Preview locally:** `node site/build.mjs`, then open
  `site/public/index.html`.

## Licence

MIT. © 2026 Duer Ventures LLC.

## Copy editor

`node site/editor.mjs` writes `site/editor/index.html`: a form for every string in
`copy.json` beside a live preview, using the same template as the build
(`site/render.mjs`). It is published as a private Claude artifact, not with the
site. Re-run it after `copy.json` changes so it starts from the live text.
