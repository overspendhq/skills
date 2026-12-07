# LLM APIs and routers

Anthropic · OpenAI · OpenRouter · Google Gemini · AWS Bedrock · Together ·
Fireworks · xAI
(per-output and GPU-second model hosting is in `ai-inference.md`)

billing model checked: 2026-12-07, each vendor's API pricing page (Bedrock's
page was read in part)
not checked: Groq (its pricing page showed no prices), Mistral, Cohere, Azure
checks run on a real account: no

Model prices and model names change faster than anything else in this skill.
Fetch the pricing page before every audit and take every multiplier below as a
thing to confirm, not a fact.

## Get the data

- **Bill:** each provider's usage or cost page, by model, by API key and by
  workspace or project. If the team has LLM tracing in an analytics or
  observability tool, cost by feature from there is better.
- **Config:** API keys and which service uses each; workspaces or projects;
  spend limits; auto-reload settings.
- **Code:** every call site. Search for SDK imports and for raw calls to each
  provider's hostname. For each call site note: model, max output, whether the
  prompt prefix is stable, which tools are enabled, and whether anyone is
  waiting for the answer.

## The levers, in the order they usually pay

### 1. Model fit
Within one vendor the input price of the most capable model was 80 to several
hundred times the price of the smallest when checked. No other lever is that
large. For each call site, ask whether the task is classification, routing,
extraction, short rewriting or summarising. Those rarely need the top model.

- Test the smaller model on real samples before recommending the switch, and
  report the result.
- Trade-off: quality on the hard cases; more retries can erase the saving.

### 2. Prompt caching
Every provider checked sells cached input at a small fraction of the base
input price, commonly a tenth or less.

- Find long, stable prefixes (system prompt, tool definitions, documents)
  sent uncached on every call.
- Check the prefix is byte-stable. A timestamp, request id or reordered tool
  list near the top defeats the cache.
- Mind the write side. Some providers charge a premium to write the cache,
  higher for a longer lifetime; one charges storage per hour instead; one
  caches implicitly with no control. A cache written and never read costs
  more than no cache. Compare cache writes with cache reads on the usage page.

### 3. Batch and flexible tiers
Work nobody waits for (evals, backfills, nightly summaries, tagging,
embeddings) sent through the synchronous API. Batch was half price at every
provider that listed it, and one provider states that batch and caching
discounts stack. Some providers also sell a slower "flex" or background tier
at a discount.

- Trade-off: results arrive in hours, not seconds.

### 4. Speed tiers switched on by default
Fast, priority and ultrafast modes are priced at multiples of standard, from
about a quarter more to several times. Search the code and gateway config for
the parameter. Is it set globally when only one interactive feature needs it?

### 5. Long-context thresholds
Several providers raise the price once a prompt crosses a token threshold,
and at least two apply the higher rate to **all** tokens in the request, not
only the excess. One counts cached tokens toward the threshold.

- Find requests just over a threshold and trim or split them.
- Whole conversation history and full tool results resent every turn are the
  usual cause.

### 6. Tools and grounding
Billed per call on top of tokens: web search, grounding (one request can run
several billed searches), file search calls and vector storage per GB per day,
code-execution containers by time with a minimum, and agent session-hours.

- Search or grounding enabled on every request when a few need it.
- File-search stores and containers left alive after the session.
- Tool definitions add input tokens to every request; unused tools cost money.

### 7. Regional and platform multipliers
Data-residency options, regional endpoints on partner clouds and private
inference each add a percentage. Was the option chosen for a requirement, or
by default?

### 8. Output and reasoning tokens
Output is priced at several times input, and at least one provider states
that thinking tokens bill as output. Check reasoning-effort settings on tasks
that do not need them, and high `max_tokens` with verbose formats.

### 9. Loops and retries
Agent loops with no step cap; retries on timeout that re-run a completed
generation; background jobs that call a model on a timer whether or not inputs
changed.

## Routers and aggregators

### OpenRouter
pricing: https://openrouter.ai/pricing

- **Billed on:** inference at each provider's list price, plus a percentage
  **platform fee on credit purchases**, which is higher on the business plan
  than on the standard plan. Using your own provider keys is free up to a
  large monthly allowance and then carries a percentage fee.
- **Check:**
  - The platform fee is a flat percentage on all spend. At meaningful volume,
    compare it with going direct for the one or two models that carry most of
    the traffic. Trade-off: losing fallback routing and one bill.
  - Is the team on the business plan for a feature it uses? The fee
    difference applies to every dollar.
  - Bring-your-own-key lets negotiated or committed provider pricing apply
    while keeping the router.
  - Per-key credit caps and budgets. They exist on paid plans; are they set?
  - Auto top-up with no ceiling.
  - Provider routing preferences. The same model is sold by several providers
    at different prices; is routing sorted by price, by speed, or left at the
    default?

### AWS Bedrock (and other cloud model platforms)
pricing: https://aws.amazon.com/bedrock/pricing/

- **Billed on:** tokens by model and region; cross-region and regional
  inference at different rates from global; a priority tier at a stated
  premium; batch and flex at a discount; provisioned throughput per model unit
  per hour with commitment terms; custom model storage and import; guardrails,
  knowledge-base retrieval and index storage, each priced separately.
- **Check:**
  - Provisioned throughput bought for a launch and still running.
  - Regional inference profiles where the global one would do.
  - Guardrails applied to every call, including internal ones.
  - Knowledge-base index storage for abandoned prototypes.
  - Imported custom models kept warm.
  - Whether going through the cloud platform costs more than the model
    vendor's own API for the same model, and whether cloud credits or
    committed spend justify that.

## Direct providers: what differs

| Provider | Pricing page | Worth knowing (as read on the date above) |
|---|---|---|
| Anthropic | https://platform.claude.com/docs/en/about-claude/pricing | Cache writes cost more than base input and more again for the longer lifetime; cache reads are a small fraction. Batch is half price and stacks with caching. A fast mode costs about double. A US-only inference option adds a multiplier. Web search bills per thousand searches. Newer models tokenise the same text into more tokens, so a model upgrade can raise cost at an unchanged list price. |
| OpenAI | https://developers.openai.com/api/docs/pricing | Short-context and long-context prices per model. Batch and flex about half price; background modes at a smaller discount. Fast and ultrafast modes at multiples of standard, with a dated increase announced. Regional processing adds a percentage. File search bills storage per GB per day; containers bill per session. |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing | Thinking tokens bill as output. Caching is implicit with a storage fee per hour on some models. Search grounding bills per query after a free allowance. Priority tier at a premium. Several models carry dated price increases. Free-tier requests may be used to improve the vendor's products; paid ones are not. |
| Together | https://www.together.ai/pricing | Serverless tokens with a cached rate; dedicated endpoints per GPU-hour (check for idle ones); geo-pinned variants cost more; fine-tuning jobs have minimum charges. |
| Fireworks | https://fireworks.ai/pricing | Spot and flex tiers at half price; cached input at half or less with no write fee; priority costs more; dedicated deployments scale to zero after an hour by default; a monthly spend limit and auto-reload exist. |
| xAI | https://docs.x.ai/docs/models | Crossing the long-context threshold doubles the rate for every token in the request. Cached input is discounted less steeply than at other providers. |

## Keys, limits and attribution

- One key shared by everything, so cost cannot be attributed. This is a
  `visibility` finding and usually the first one.
- No workspace, project or per-key spend limit.
- Auto-reload of prepaid credits with no ceiling.
- Keys for services that no longer exist.
- Team-plan seats that include monthly API credits which expire unused, while
  the same company pays for API usage on another account.
- Dev and CI traffic on the production key and the top model.

## Traps

- Per-token price is not cost. Compare cost per finished task, including
  retries and longer prompts.
- A model upgrade can change the tokeniser. Re-measure tokens per request
  after any model change.
- Dated promotions and announced increases appear on several pricing pages.
  A saving that depends on a promotional rate needs its end date in the
  finding.
