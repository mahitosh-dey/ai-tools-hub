# Newsletter 003, 24 December 2026

**Paste from `newsletter/2026-12-24-PASTE-THIS.txt`, not from this file.**
This file contains notes that must never reach a subscriber. The first send
carried exactly this kind of internal note into the email.

---

## Blocking: do not send until both of these are true

1. **`/blog/ai-citation-link-rot-audit` returns 200.** The email links to it.
   It was 404 when this draft was written because the post is scheduled for
   24 December and still needs its cover image. Check the link before sending,
   not after.
2. **The footer carries a real postal address.** It still reads "Kalyani,
   India" with no street line and no PIN code. This has been an open item in
   `LOG.md` since 16 December. It is a legal requirement for bulk email and a
   term of MailerLite's own policy, not a nicety.

---

## Campaign fields

| Field | What to put |
|---|---|
| Name | `Newsletter 003` |
| Subject | `The code editor in half my coding posts has a different name now` |
| Sender | `mahitosh@aivaultblog.com`, name `Mahitosh at AI Vault` |
| Preheader | `Cursor is now Grok Build. The prices did not move. A lot of links did.` |
| Recipients | All subscribers |

Alternative subject if you would rather lead with the audit:
`I tested all 137 sources this site cites. Nothing was deleted.`

I picked the first because a good number of this list writes code, and a tool
they open daily changing its name is the item that affects them today. The
audit is the better story and the worse subject line, because it is about me.

## The "why you are getting this" line, finally

`LOG.md` has carried this as an open item since 16 December. The false line
("or made a purchase from us") was removed and never replaced. Suggested
replacement for the footer, which is true and checkable:

> You are receiving this because you signed up for updates at aivaultblog.com.

Nothing on this site has ever been for sale, so any wording implying a
purchase is false. Some of this list signed up as far back as 30 July and will
not remember doing it, which is exactly the case this line exists to serve.

## Why these four

1. The Cursor rename, because a chunk of this list uses it and the name
   changed under them. It also leads naturally into item two.
2. The citation audit, because it gives the reader a method they can apply to
   their own work, which is the format that worked in send 002.
3. The licence thresholds, kept short. It is the week's other post and the
   MiniMax territory finding is the single most surprising thing in it.
4. The 31 versus 19 error, because the format promises what I got wrong and
   this one is about trusting your own tooling, which is a better lesson than
   a misread price.

## Facts in the email and where each came from

| Claim | Source | Read |
|---|---|---|
| Cursor renamed Grok Build, announced 30 November 2026 | grok.com/news/cursor-is-now-grok-build | 21 Dec 2026 |
| "Cursor is now Grok Build" on the homepage | cursor.com, quoted verbatim | 21 Dec 2026 |
| SpaceX acquisition completed 14 August 2026 | cursor.com/blog/joining-spacex | 21 Dec 2026 |
| @Cursor becomes @Build from 7 December | grok.com rename announcement | 21 Dec 2026 |
| $8, $30, $100, $200 monthly; $80, $300, $1,000, $2,000 annual | docs.grok.com migrated billing docs | 21 Dec 2026 |
| X benefits on paid tiers, ad-free scrolling on the top tier | grok.com/pricing | 21 Dec 2026 |
| 137 URLs, 19 real moves, no real 404s, 134 real citations | This repository, measured directly | 21 Dec 2026 |
| Eleven brand moves and the six named domain pairs | Same measurement | 21 Dec 2026 |
| Cursor split: 5 billing URLs moved, 3 blog URLs stayed | Same measurement | 21 Dec 2026 |
| Stability terminates at $1M; Kimi K2 display rule | Primary LICENSE files | Dec 2026 |
| Llama "which Meta may grant to you in its sole discretion" | Llama 3.3 licence, quoted verbatim | Dec 2026 |
| MiniMax H3 excluded territories, 6.9M downloads in 30 days | Licence file and Hugging Face API | 21 Dec 2026 |
| 31 versus 19 moved links | This repository's own tooling | 21 Dec 2026 |

Every figure was read from a primary source on the date given. Nothing in it
is reported second hand.

## Checks already done

- No em dashes, en dashes, curly quotes or emoji.
- Not hard wrapped. Each paragraph is a single line, which is what
  MailerLite's editor needs. The first send taught this the hard way.
- 778 words against 701 for send 002. The four-item structure costs about
  eighty words over three items. I drafted it at 802 and cut three padded
  sentences rather than leave it there.
- Four items rather than three. The licence item is deliberately the shortest,
  so the count does not make the email feel longer than the last one.

## Checks that are yours, from SENDING.md

1. **Confirm `/blog/ai-citation-link-rot-audit` returns 200 before sending.**
2. **Confirm the footer postal address has a street line and a PIN code.**
3. Preview on desktop and mobile.
4. Send a test to yourself and open it in real Gmail, not the in-app preview.
   Three rounds of tests caught three problems the preview did not show.
5. Read the subject line in the test. A blank subject renders as a plausible
   `[Test]` and nothing else, which is how send 002 nearly went out unnamed.
6. Confirm the unsubscribe link is present.
7. Click all three links.

## After sending

Add the row to `newsletter/LOG.md` and move the "Next send due" heading to the
week of 2026-12-29. If the postal address was fixed before this send, close
that open item in `LOG.md` rather than carrying it a fourth time. Same for the
"why you are getting this" line.
