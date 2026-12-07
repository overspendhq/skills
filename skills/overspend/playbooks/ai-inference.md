# Model hosting and media generation APIs

Replicate · fal · Modal · RunPod · ElevenLabs
(token-billed LLM APIs are in `llm-apis.md`; self-run fleets in `gpu-rental.md`)

billing model checked: 2026-12-07, each vendor's pricing page
checks run on a real account: no

The same finding recurs across all of these: **paying for a GPU that is warm
and idle.** Each vendor words its idle rule differently, so read the rule and
then measure busy time against billed time.

## Replicate
pricing: https://replicate.com/pricing

- **Billed on:** public models by run time or per output; **private models
  for all the time instances are online, including setup and idle.**
- **Check:**
  - Private deployments with a minimum instance count above zero. Compare
    billed seconds with prediction seconds.
  - Hardware tier per model against what the model needs.
  - Public models billed per output where a cheaper variant of the same model
    passes the team's quality bar.

## fal
pricing: https://fal.ai/pricing

- **Billed on:** model APIs per output (image, megapixel, second of video,
  characters) from prepaid credits; serverless GPUs per second, **including
  setup, idle, draining and keep-alive time.**
- **Check:**
  - `keep_alive` and minimum concurrency on serverless apps.
  - Output size. Per-megapixel and per-second pricing means resolution and
    duration defaults in the code set the bill.
  - Generations the user never sees: previews rendered at full size, retries
    after client timeouts, batch sizes above one by default.

## Modal
pricing: https://modal.com/pricing

- **Billed on:** GPU, CPU and memory per second; CPU and memory at the higher
  of requested and used; a region multiplier; sandboxes at a multiple of list
  price; volumes; egress; a plan fee on the team tier.
- **Check:**
  - Idle timeout per function. Containers stay alive after the last input by
    default and that time is billed.
  - `keep_warm` / minimum containers on functions with sparse traffic.
  - CPU and memory requests set far above use.
  - Region pinning that triggers the multiplier without a latency or
    compliance reason.
  - Sandboxes used where a function would do.
  - Is a workspace budget set?

## RunPod
pricing: https://www.runpod.io/pricing

- **Billed on:** pods per second by GPU; serverless per second; storage,
  where **idle volume disk is priced higher than running**; network storage.
- **Check:**
  - Stopped pods with large volumes. They keep billing, at the higher idle
    rate.
  - Pods left running after a training job or a notebook session.
  - Serverless active workers set above zero.
  - Secure against community cloud for workloads with no compliance need.
- **Trap:** the page says spot pods are not offered. Savings come from
  stopping, right-sizing or a reservation, not from a spot tier.

## ElevenLabs
pricing: https://elevenlabs.io/pricing/api

- **Billed on:** characters for speech, hours for transcription, minutes for
  realtime and effects, per finetune; plans include credits that convert at a
  plan-specific rate.
- **Check:**
  - Model choice. The faster models are priced lower per character; are the
    premium ones needed for every use?
  - Regenerating identical audio. Cache by text and voice.
  - Realtime sessions left connected; they bill by connected minute plus
    tokens.
  - Dubbing bills per source minute per target language.
  - Plan credits unused each month, or heavy pay-as-you-go on top of a small
    plan.

## Cross-vendor checks

- **Same model, three vendors.** Many models are sold by several of these at
  different prices and units. Compare on the team's real output sizes.
- **Hosted API against self-run.** Below steady utilisation, per-output
  pricing wins; state the break-even volume.
- **Failed and abandoned generations.** Count jobs whose result was never
  fetched.
