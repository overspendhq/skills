# Finding format

Every finding uses these fields, in this order.

```markdown
### <n>. <Vendor>: <what to change, as an action>

**<One plain sentence: what to do and what it saves.>**

- **Saving:** $<n>/month (<measured | estimated | unmeasured>)
- **Type:** cancel | downgrade | right-size | schedule | move | code change | renegotiate | visibility
- **Layer:** bill | config | code (list every layer the evidence came from)
- **Evidence:** what you measured, the window, the source. Include the command
  or query so the user can re-run it.
- **Why it is this way:** the config value or code location behind the charge
  (`path/to/file:line`), if there is one.
- **Trade-off:** what gets slower, less safe or less convenient. "None found"
  is allowed only after you searched for dependants; say where you looked.
- **Effort:** minutes | hours | days, and who has to do it (anyone, an admin,
  an engineer who knows the service).
- **Reversible:** yes | no | within <period>, taken from what the vendor says.
- **Next step:** the exact dashboard path or command for a human to run.
- **To size it:** only when the saving is unmeasured: the one number that
  would size it, and the command, query or page that gives it.
```

## Rules for the fields

**Saving.** Monthly, in the currency on the bill. `measured` means the number
comes straight off an invoice line that goes to zero. `estimated` means you
computed it from usage and a price; show the arithmetic. `unmeasured` means you
believe there is a saving but could not size it; give the query that would.

**Type.**
- `visibility` is for cases where the team cannot see a cost at all: a cost
  gauge that reports nowhere, a vendor with no budget alert, a shared card with
  no owner. It carries no saving but usually goes near the top.
- `renegotiate` is for committed-use discounts, annual plans, startup credits
  and volume tiers. State what the team would commit to.

**Trade-off.** This is the field that makes the report worth trusting. Write it
as a consequence a person would notice: "builds queue behind each other for
about four hours a month", not "reduced concurrency".

## Kept on purpose

A charge that looks cuttable but has a dependant goes in its own section:

```markdown
### <Vendor>: <charge>, $<n>/month, keep

- **Looks like:** why it reads as waste.
- **Depends on it:** the code or process that relies on it (`path:line`).
- **To cut it safely:** what would have to change first, if anything.
```

## Ranking

Sort findings by saving per month, largest first, within three groups:

1. **Do now**: minutes of effort, reversible, no trade-off worth naming.
2. **Decide**: real saving with a real trade-off. The user chooses.
3. **Project**: needs engineering time. Include a rough payback period
   (effort cost against monthly saving).
