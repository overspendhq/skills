# Ways in, per vendor

For each vendor: the quickest way to read the account, and what to tell the
user when you cannot. Use it in step 2 and again when writing "Open these
next" in the report.

These are pointers, not a contract. CLIs and dashboards move. Before you put a
command or a click path in front of the user, confirm it: run the CLI's
`--help`, or fetch the vendor's docs page. If a pointer here is wrong, say what
you found instead and carry on.

The same three rules hold for every row: read-only calls only, never print a
key, never ask for a secret in chat.

## How to phrase the ask

Bad: "Anthropic: not read. Check the console."

Good: "Anthropic, likely your second-largest bill. Create an Admin key in the
console (Settings → Admin keys), put it in `ANTHROPIC_ADMIN_KEY`, and I can
read cost by model and by API key for the last 30 days. Without it: download
the usage CSV from Console → Usage and drop it in this folder."

Every ask names the vendor, why it is worth doing, the exact step, the
fallback export, and what it opens.

## GPU and inference

| Vendor | Live read | Key and variable | Export fallback | Derive from own data |
|---|---|---|---|---|
| Vast.ai | `vastai show instances`, `vastai show invoices` | Account → API key; `vastai set api-key`. Check the account first: an empty instance list usually means the wrong login | Billing page → invoices | Pod-hours from the team's own orchestrator logs × the hourly price on each instance |
| RunPod | API (GraphQL) with a read-only key; `runpodctl` for pods | Settings → API keys, read-only; `RUNPOD_API_KEY` | Billing → usage export | Same as above |
| Modal | `modal app list`, usage in the dashboard | `modal token new` | Dashboard → Usage → export | Function-seconds from logs |
| Replicate, fal, Together, Fireworks | Dashboard usage pages; billing APIs vary | An API token in the vendor's usual variable | Billing → invoices | Calls and model per call from the team's request log |

## LLM APIs

| Vendor | Live read | Key and variable | Export fallback | Derive from own data |
|---|---|---|---|---|
| Anthropic | Usage and Cost Admin API, by model, key and workspace | An **Admin** key (a normal API key cannot read usage); `ANTHROPIC_ADMIN_KEY` | Console → Usage, and → Cost: export CSV | Token counts in the team's own LLM log or analytics × today's price per model |
| OpenAI | Organization Usage and Costs API | An **Admin** key; `OPENAI_ADMIN_KEY` | Dashboard → Usage → export | Same |
| OpenRouter | Credits and activity endpoints | The key the app already uses reads its own usage; a provisioning key reads all keys | Activity page → export | Same; the response of each call also carries its cost |
| Gemini | Google Cloud Billing for the project (`gcloud billing`), or AI Studio usage | `gcloud auth login` with Billing Viewer | Cloud console → Billing → Reports → download CSV | Same |
| AWS Bedrock | `aws ce get-cost-and-usage` filtered to Bedrock | `aws sso login`; needs Cost Explorer read | Billing → Cost Explorer → export | Same |
| xAI, Perplexity, others | Console usage page | n/a | Usage or invoices export | Same |

## Hosting, CI, edge

| Vendor | Live read | Key and variable | Export fallback |
|---|---|---|---|
| Vercel | `vercel usage`, `vercel teams ls`, `vercel project ls` | `vercel login`; check `--scope` is the paying team | Team → Usage / Billing → invoices |
| Fly.io | `fly apps list`, `fly machines list`, `fly volumes list` read config. The CLI does not print the invoice | `fly auth login`; check the org | Dashboard → org → Billing → latest invoice |
| Cloudflare | `wrangler whoami`; API with a token that has Billing Read and Analytics Read | Create a custom read-only token; `CLOUDFLARE_API_TOKEN` | Dashboard → Manage account → Billing → invoices |
| GitHub | `gh api /organizations/<org>/settings/billing/usage` | `gh auth refresh -s read:org` (billing needs an org owner or billing manager) | Org → Settings → Billing → usage report |
| Railway, Render, Netlify | Each has a CLI that lists services; invoices are in the dashboard | The vendor's login command | Billing → invoices |
| Docker Hub | n/a | n/a | Billing page: plan and seat count |

## Data

| Vendor | Live read | Key and variable | Export fallback | Derive from own data |
|---|---|---|---|---|
| Supabase | `supabase projects list`; Management API for usage | `supabase login` | Org → Billing → usage and invoices | Row counts, storage and egress from the project itself |
| Neon | `neonctl projects list`; consumption endpoints on the API | `neonctl auth`, or an API key in `NEON_API_KEY` | Billing → invoices | n/a |
| Upstash | Console; developer API with the account email and a management key | Create a read-only management key | Console → Billing | Command counts if the app logs them |
| PlanetScale, Turso, Convex, MongoDB Atlas | Each CLI lists databases and plan | The vendor's login command | Billing → invoices | n/a |
| Pinecone, Algolia | Dashboard usage | n/a | Usage and invoices export | Record or vector counts from the app |
| Object storage (R2, Tigris, S3) | Bucket size and object count through the S3 API with the app's own keys | Keys already in the env, with the user's yes | Billing → usage | n/a |

## Auth, email, messaging

| Vendor | Live read | Key and variable | Export fallback | Derive from own data |
|---|---|---|---|---|
| Clerk | Backend API user and organisation counts with the secret key already in the env | With the user's yes, the existing `CLERK_SECRET_KEY`, GET only | Dashboard → Billing | Monthly returning users from the app's own users table or analytics |
| Auth0, WorkOS | Management API | A read-only machine-to-machine app | Billing → invoices | Monthly active users, SSO connection count |
| Loops | The API has no billing endpoint. Contact counts and lists are readable with the API key already in the env | With the user's yes, the existing `LOOPS_API_KEY`, GET only | Settings → Billing: plan and subscribed-contact count | Users who were ever sent to Loops, from the code path that creates contacts × the tier on the pricing page |
| Resend, Postmark, SendGrid | Sends and domains through the API with the existing key | With the user's yes, the existing key, GET only | Billing → usage | Rows in the app's send log per month |
| ActiveCampaign, Customer.io, Intercom | Contact counts through the API | A read-only key | Billing page: plan, contact tier, seats | n/a |
| Twilio | Usage Records API | Account SID and a restricted read key | Console → Billing → usage | Rows in the send log |

## Analytics and observability

| Vendor | Live read | Key and variable | Export fallback |
|---|---|---|---|
| PostHog | Its MCP server (billing spend and usage tools), or a personal API key | `POSTHOG_PERSONAL_API_KEY` | Organization → Billing |
| Sentry | Stats API by category and project | An auth token with org read; `SENTRY_AUTH_TOKEN` | Settings → Usage & Billing → export |
| Datadog | Usage Metering API | An API key and an application key with usage read | Plan & Usage → export |
| Mixpanel, Amplitude, Segment, LaunchDarkly, Statsig | Dashboards; usage APIs vary | n/a | Billing or usage page export |

## Everything else

| What | The ask |
|---|---|
| Seats (Slack, Linear, Notion, Figma, Cursor, ChatGPT or Claude teams) | An admin exports the member list with last-active dates. That one file is the whole audit for a seat-priced tool |
| Social and scheduling APIs (X API, Buffer) | Billing page: the plan name and price. Then check the code for whether the paid tier's features are used |
| Stripe | `stripe login`, then read fees and Billing or Radar add-ons from balance transactions |
| Anything with no trace in code | A card or expense export for the last three months. Nothing else finds these |
