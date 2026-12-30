# Newsletter log

One line per send. The point of this file is the gap column: it exists so a
five month silence cannot happen again without it being visible.

Cadence committed to on 10 December 2026: **one email a week.**

| # | Date | Subject | Sent to | Notes |
|---|---|---|---|---|
| 001 | 2026-12-10 | Three of four AI pricing pages would not tell me the price | 4 | First send ever. Three subscribers had waited since 30 July, one since 4 December. Sender `mahitosh@aivaultblog.com`, authenticated the same day. |
| 002 | 2026-12-16 | One of these four bills you when the customer gives up | 4 | Gap of 6 days, inside the weekly promise. Two test sends. The first went out with an empty subject field and MailerLite's default footer claiming the reader had "made a purchase from us", which is false and had been an open item since send 001. Both fixed before sending. |
| 003 | 2026-12-24 | Not sent | 0 | Missed. It was due Thursday 24 December under the weekly promise. The draft at `2026-12-24-PASTE-THIS.txt` was finished on 22 December and is still sitting unsent on 30 December. One thing has been blocking it since then: the footer address has no street line and no PIN code, which is the open item recorded under send 002. Nothing else was waiting on anything. The gap from send 002 is 14 days as of 30 December, against a promise of 7. Logged on 30 December, not on the day it was missed. |

## Next send due

The week of 2026-12-22 passed with nothing sent. That week had been named
here in advance as one of the two most likely to break the cadence, it was
confirmed on 14 December as a normal working week, and it broke anyway. So
the weekly promise on `/newsletter` and in the signup form is false as it
stands on 30 December, and stays false until either a send goes out or the
wording changes.

**Next send due: as soon as the footer address is complete.** Send 003 is
written and waiting, not unwritten. If it goes out before 1 January it is a
late send that is still timely, because the Gemini price increase it covers
takes effect that day. After 1 January it needs rewriting before it is worth
sending at all.

The week of 2026-12-29 is the second of the two weeks flagged as risky. It
now has two sends riding on it rather than one.

## What goes in one

Decided 10 December 2026. The email is built from work already done, so it
costs about an hour and not a second content operation:

1. The posts published that week, usually two, as plain links.
2. The vendor pricing pages read while writing them, with the dates.
3. Anything that turned out to be wrong, including my own errors.

Every claim carries the date it was read. No deals, no discount codes, no
early access, because there are no vendor arrangements to offer.

## Things learned on the first send

- **Paste from `*-PASTE-THIS.txt`, never from the draft.** The first test send
  carried the internal notes section into the email, including a line naming
  which paragraph was strongest.
- **Never paste hard-wrapped markdown into the editor.** It keeps every line
  break and the email renders as short ragged lines that break on a phone.
- **MailerLite does insert an unsubscribe link automatically.** Its help pages
  never state this. Confirmed by looking at a test send.
- **Check the postal address survives any footer edit.** Removing MailerLite's
  default "or made a purchase from us" line can take the address with it, and
  most email law requires one.
- **Send a real test to yourself and read it in Gmail.** Three rounds of tests
  caught three separate problems that the in-app preview did not show.

## Things learned on the second send

- **A blank subject survives everything else.** The first test looked perfect
  in Gmail and the subject line was empty. MailerLite prefixes test sends with
  `[Test]`, so an empty subject renders as a plausible-looking `[Test]` and
  nothing else. Read the subject in the test, not just the body.
- **The default footer made a false claim for two sends running.** "or made a
  purchase from us" was in send 001 and was flagged then, and it was still
  there on 16 December because nobody had opened the footer editor. There is
  nothing to purchase on this site. Removed.
- **Check the footer and the body sign-off together.** They sit a few pixels
  apart in the rendered email and reading them separately is how you end up
  with the address printed twice or the site link lost.
- **Still thin: the postal address.** It reads "Kalyani, India" with no street
  line and no PIN code. Improved from "Kalyani, Kalyani" but still not an
  address a letter could reach. Open item.
- **Worth adding back: a true "why you are getting this" line.** The false one
  was removed rather than replaced. A correct version reduces spam complaints
  from subscribers who forgot signing up, which on this list means people who
  waited from 30 July. Open item.

## Things learned on the first miss

- **An open item quietly became a blocker.** The missing street line was
  logged on 16 December as an improvement to make. By 24 December it was the
  only thing standing between a finished draft and a send, and nothing in
  this file said so. An open item that can stop a send should be written down
  as a blocker, with the name of whoever can clear it.
- **The miss was not recorded on the day it happened.** It was added here on
  30 December, six days late, from memory rather than from a note. A log that
  only gets written when the work goes well measures nothing.
