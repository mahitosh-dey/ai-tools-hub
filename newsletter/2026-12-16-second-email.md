# Newsletter 002, 16 December 2026

**Paste from `newsletter/2026-12-16-PASTE-THIS.txt`, not from this file.**
This file contains notes that must never reach a subscriber. The first send
carried exactly this kind of internal note into the email.

---

## Campaign fields

| Field | What to put |
|---|---|
| Name | `Newsletter 002` |
| Subject | `One of these four bills you when the customer gives up` |
| Sender | `mahitosh@aivaultblog.com`, name `Mahitosh at AI Vault` |
| Preheader | `Four AI support agents, nearly the same price, four definitions of what you are paying for.` |
| Recipients | All subscribers |

Alternative subject if you would rather lead with the self-audit:
`I measured how long my own mistakes stay online. 144 days.`

I picked the first one because it is about the reader's money rather than
about me, and because last week's subject was already self-deprecating. The
honesty is still in the email, in the third item, which is where it belongs.

---

## Why these three

1. The support agent pricing post, because the Intercom finding is the single
   most useful thing published this week for anyone actually buying one.
2. The 144 days post, because it gives the reader a test they can use on any
   article, including mine.
3. The Perplexity miss, because the format promises the things I got wrong and
   this week produced a good one. It also lands better straight after a post
   about corrections being incomplete.

## Facts in the email and where each came from

| Claim | Source | Read |
|---|---|---|
| Fin $0.99 per outcome | Intercom pricing page | 14 Dec 2026 |
| "They don't ask for more help after Fin responds" | Intercom pricing page, quoted verbatim | 14 Dec 2026 |
| Gorgias $0.90 annual, figures only in structured data | Gorgias pricing page | 14 Dec 2026 |
| Zendesk £1.30 committed and US$ 2.00 pay as you go | Zendesk comparison table, India locale | 14 Dec 2026 |
| Salesforce $2.00 per conversation, conversation undefined | Salesforce Agentforce pricing page | 14 Dec 2026 |
| 144 day average, 91 edits, 44 update dates | This repository's git history | 15 Dec 2026 |
| Google's standard for refreshing a date | Google Search blog, 11 March 2019 | 15 Dec 2026 |
| Perplexity 3 Pro Searches a day, 1 Research Query a month | Perplexity help centre, plan article | 15 Dec 2026 |
| perplexity.ai/hub/pricing prints "Limited" and no number | Perplexity pricing page | 15 Dec 2026 |

Every figure in the email was read from the vendor's own page on the date
given. Nothing in it is reported second hand.

## Checks already done

- No em dashes, en dashes, curly quotes or emoji.
- Not hard wrapped. Longest line is one full paragraph, which is what
  MailerLite's editor needs. The first send taught this the hard way.
- All three blog links return HTTP 200 as of 16 December 2026.
- 701 words, which is a little longer than send 001 and still a single scroll.

## Checks that are yours, from SENDING.md

1. Preview on desktop and mobile.
2. Send a test to yourself and open it in real Gmail, not the in-app preview.
   Three rounds of tests caught three problems the preview did not show.
3. Confirm the unsubscribe link is present. MailerLite does insert one, which
   was confirmed by looking at a test send on 10 December, but look anyway.
4. Confirm the postal address is still in the footer. Removing MailerLite's
   default "or made a purchase from us" line can take the address with it.
5. Click all three links.

## After sending

Add the row to `newsletter/LOG.md` and move the "Next send due" heading to the
week of 2026-12-22. The gap column is the whole point of that file.
