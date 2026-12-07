# Email, SMS and customer messaging

Resend · Loops · Postmark · SendGrid · Customer.io · Twilio SMS · Intercom

billing model checked: 2026-12-07, each vendor's pricing page
checks run on a real account: no

The first question for this whole category: **how many of these does the team
pay for, and which jobs does each one do?** Three email senders is common:
one for auth mail, one for product mail, one for marketing.

## Resend
pricing: https://resend.com/pricing

- **Billed on:** transactional emails sent, and marketing contacts, as two
  separate plan families. Also automation runs, extra inboxes, extra domains,
  dedicated IPs, SSO.
- **Check:**
  - Inbound and inbox mail counts toward the transactional quota. Look for an
    inbound route receiving spam or bounces.
  - Each recipient of an API send counts as one email. Find sends with long
    `to`/`cc` lists or internal BCCs.
  - Marketing is priced by contacts, not sends. Count contacts never emailed
    or long unengaged.
  - Is pay-as-you-go overage switched on? It is opt-in; when it is on, sends
    continue past quota in billed buckets.
  - Paid add-ons: domains pack, dedicated IP, SSO. Is each in use?
- **Trap:** monthly billing only, so there is no annual saving to find.

## Loops
pricing: https://loops.so/pricing

- **Billed on:** subscribed contacts only. Sends are not charged on paid
  plans; unsubscribed contacts are stored free; seats are free.
- **Check:**
  - Subscribed contacts with no open or click in 6 to 12 months. Unsubscribing
    or archiving them is the whole lever.
  - Sign-up flows that add every new account as a subscribed contact,
    including test, bot and disposable-domain sign-ups.
  - Transactional sends are included. If the team also pays a transactional
    sender, ask why.
- **Trap:** the page shows only a starting price; read the real tier from the
  invoice.

## Postmark
pricing: https://postmarkapp.com/pricing

- **Billed on:** emails sent per month, with per-thousand overage billed in
  arrears. Add-ons: dedicated IPs, custom retention, DMARC monitoring per
  domain.
- **Check:** plan quota against real volume (unused emails do not roll over);
  DMARC monitoring on domains nobody reads the reports for; dedicated IPs
  below the volume that warrants them.

## SendGrid (Twilio)
pricing: https://www.twilio.com/en-us/products/email-api/pricing

- **Billed on:** monthly send volume tier, plus dedicated IPs, extra activity
  history, validation credits. Marketing Campaigns is a separate product with
  its own bill.
- **Check:** legacy accounts left running after a migration to another sender
  (search the code for the API key's use); tier against volume; a paid
  Marketing Campaigns plan with no recent campaigns.

## Customer.io
pricing: https://customer.io/pricing

- **Billed on:** the account's **maximum** number of identified profiles
  (people and objects) in the period, plus emails over the included amount,
  plus AI credits.
- **Check:**
  - Profile count is a high-water mark. Find what creates profiles: is every
    anonymous visitor or trial sign-up identified?
  - Stale profiles that can be deleted or suppressed before the next cycle.
  - The Premium tier is annual with a high floor. What feature holds the team
    there?

## Twilio SMS
pricing: https://www.twilio.com/en-us/sms/pricing/us

- **Billed on:** message **segments** (not messages), carrier fees added per
  message, phone number rental, registration fees, a fee for failed messages,
  and per-message add-ons.
- **Check:**
  - Segments per message. Long templates and any non-GSM character (emoji,
    curly quotes) raise the segment count. Read templates in the code.
  - OTP by SMS where an authenticator app, passkey or email code would do.
  - Retry loops that resend on failure; failed messages are still charged.
  - Rented numbers and short codes nothing sends from.
  - Per-message add-ons that are enabled account-wide.
  - Auth vendors resell SMS at a markup. Check whether SMS is billed here, by
    the auth vendor, or both.

## Intercom
pricing: https://www.intercom.com/pricing

- **Billed on:** seats by type (full and lite), AI resolutions per outcome,
  per-teammate and per-workspace add-ons, and per-message channels (SMS,
  WhatsApp, bulk email).
- **Check:**
  - Full seats held by people who only read. Lite seats are included in
    quantity on higher plans.
  - AI outcome volume and what counts as an outcome. The page counts a
    customer going quiet after the bot answers. Sample conversations and judge
    whether those were real resolutions.
  - Is a spending limit set for AI outcomes?
  - Per-workspace add-ons that were trialled and left on.
- **Trap:** downgrades usually take effect at renewal. Find the date.
