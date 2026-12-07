# Payments

Stripe (and billing layers built on it)

billing model checked: 2026-12-07, vendor's pricing page (some products read
from a summarised part of the page; confirm before quoting)
checks run on a real account: no
pricing: https://stripe.com/pricing

Payment fees are usually the largest vendor cost a small company never
audits, because they are netted out of payouts and never arrive as an invoice.

## Get the data

- **Bill:** the balance report or fee report by fee type for the last three
  months. Fees by category are the starting point; ask the user to export it
  if you cannot read it.
- **Config:** which products are enabled (billing, tax, fraud tools,
  invoicing, data exports, revenue recognition, identity checks).
- **Code:** how charges are created: currency, payment methods offered,
  subscription against one-off, invoice settings.

## Checks

### Fee mix
Break total fees into: base processing, international card surcharge,
currency conversion, disputes, and each add-on product. The surcharges often
exceed the base fee for a company with overseas customers.

### Percentage-of-volume products
Subscription billing, tax calculation, invoicing and revenue recognition are
each priced as a percentage of volume or per transaction. For each one that is
on:

- Is it needed for every charge, or only some?
- Is there a fixed-price annual option that is cheaper at this volume?
- Is a second billing layer (an auth vendor's billing, a merchant-of-record
  service) taking its own percentage on top?

### Currency
Charging in one currency to customers who pay in another adds a conversion
fee. Presenting local currencies, or holding balances in more than one
currency, can remove it. Trade-off: more reconciliation.

### Payment methods
Bank debits are priced far below cards and are capped per transaction. For
large invoices and annual plans, offering them first is a direct saving.
Trade-off: slower settlement and a different failure pattern.

### Disputes and fraud tools
Dispute fees are charged on receipt, and some are not refunded on a win. Count
disputes, and compare the per-transaction cost of fraud screening with the
dispute cost it prevents.

### Refunds
Processing fees are not returned on refunds. A high refund rate from trials
or duplicate charges is a fee cost; find the cause in the checkout flow.

### Payouts
Instant payouts carry a percentage fee. Is anyone using them out of habit?

### Negotiation
Above a volume threshold, custom pricing is available. State the last twelve
months' volume and mix as the basis. This is a `renegotiate` finding.

## Traps

- Read-only applies with extra force here. Do not create, refund or modify
  anything. Use reports and restricted read keys only.
- Never put card or bank details in the report.
- Small fixed add-ons (custom checkout domain, data sync) are easy wins but
  check what links to them first.
