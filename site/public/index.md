# Stop paying for services you don’t need

Overspend audits your engineering spend by looking at configurations, code, and bills. It flags wasted spend and recommends opportunities to save.

- Open agent skill, MIT licensed, read-only. It never changes or cancels anything.
- Install: `npx skills add overspendhq/skills`
- Then ask your agent: "audit our costs"
- Source: https://github.com/overspendhq/skills
- Example report: https://www.overspend.dev/example

## Agentic development can lead to expensive mistakes

Overspend looks at cost drivers across every layer of your stack.

- **Compute.** Charges per vendor, per line.
- **Config.** Settings determine your ultimate bill.
- **Code.** Business logic determines how you use your services.

## 70 providers. The stack your agent would pick.

We’ve written playbooks for the modern vendor stack: what the vendor bills on, what inflates it, and what looks like waste but is not.

- **Hosting:** Vercel, Fly.io, Cloudflare, Railway, Render, Netlify
- **Databases and search:** Supabase, Neon, PlanetScale, Turso, Convex, MongoDB Atlas, Firebase, Upstash, Pinecone, Algolia
- **Models and GPUs:** Anthropic, OpenAI, OpenRouter, Gemini, AWS Bedrock, Together, Fireworks, xAI, Replicate, fal, Modal, RunPod, ElevenLabs, GPU marketplaces
- **Auth:** Clerk, Auth0, WorkOS
- **Email, SMS, messaging:** Resend, Loops, Postmark, SendGrid, Customer.io, Twilio, Intercom
- **Analytics and flags:** PostHog, Mixpanel, Amplitude, Segment, Statsig, LaunchDarkly
- **Errors, logs, traces:** Sentry, Datadog, Axiom, Better Stack, Grafana Cloud, Honeycomb
- **Jobs, CI, agent infrastructure:** Inngest, Trigger.dev, GitHub Actions, Depot, Browserbase, E2B, Firecrawl
- **Media:** Mux, Cloudinary, UploadThing
- **Payments:** Stripe
- **Team tools:** GitHub Copilot, Claude, ChatGPT, Linear, Figma, Slack, Notion

Playbooks hold no prices: the skill reads them from your invoice or the vendor’s page on the day.

Request a vendor: https://github.com/overspendhq/skills/issues/new

## Cost management involves tradeoffs

A list of things to cancel is easy. Overspend explains the trade-off for each one, and tells you when a charge actually matters.

- **Read-only.** It never changes a plan, removes a seat or cancels anything. You get the exact step to run.
- **Runs on your machine.** Your agent, your repo, your logged-in CLIs. Nothing is sent anywhere.
- **No prices from memory.** Every price comes off your invoice or the vendor’s page that day.
- **Measured, then claimed.** Each saving names its source and window, or says “unmeasured”.

## Three steps. About ten minutes.

Works in Claude Code and any agent that reads skills. You need the repo checked out and the vendor CLIs you already use.

1. **Install the skill:** `npx skills add overspendhq/skills`. Or clone the repo and copy skills/overspend into your skills folder.
2. **Ask for an audit:** `audit our costs`. It lists the vendors it found and asks once for what it cannot see.
3. **Read the report:** `overspend/REPORT.md`. Do now, Decide, Project, Kept on purpose. Ranked by saving. See an example.

## Need more than a one-off audit? (what’s next)

Two things are coming next. Join the list and tell us which one you want.

- **Proactive alerts.** We watch your usage and warn you the day something starts costing more than it should: a spend spike, a plan about to tip into the next tier, a vendor with no spend limit.
- **Custom playbooks.** We write and run a playbook for your stack, including the vendors and internal systems the open skill does not cover.
- **Something else.** Pick Other in the form and tell us what would help.

Waitlist: https://www.overspend.dev/#alerts

---
overspend is MIT licensed. © 2026 Duer Ventures LLC.
